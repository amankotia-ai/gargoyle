/* Pricing data and maths for /pricing, carried over unchanged from the old page (src/pages/Pricing.tsx):
   the catalogue is Items.csv, the item rules, quantities, holder surcharge, Apple retail prices, the 15% upper
   variance, GST at 18%, installation at 20% and the consultancy tiers by pincode are line for line the same.
   Pure and synchronous, so the server prerender shows real figures. Cross-checked against the old page's own
   code for every control combination (see the build report). Do not change a number here without the founder. */
import itemsCsv from '../../../Items.csv?raw';

export type LightingType = 'none' | 'smart-lights' | 'smart-switches' | 'smart-relays';

export type EstimatorState = {
  rooms: number;
  lightingType: LightingType;
  security: boolean;
  video: boolean;
  voice: boolean;
  curtainsEnabled: boolean;
  curtains: number;
  denRoom: boolean;
  premiumHardware: boolean;
};

export type ItemData = {
  id: string;
  name: string;
  purchaseRate: number;
  sellingRate: number;
  unit: string;
};

export type EstimatedItem = {
  item: ItemData;
  quantity: number;
  totalPrice: number;
};

export type Breakdown = {
  itemsLow: number;
  itemsHigh: number;
  gstLow: number;
  gstHigh: number;
  installationLow: number;
  installationHigh: number;
  consultancy: number;
  totalLow: number;
  totalHigh: number;
};

/* The old page's starting state. */
export const DEFAULT_STATE: EstimatorState = {
  rooms: 3,
  lightingType: 'smart-lights',
  security: true,
  video: false,
  voice: true,
  curtainsEnabled: false,
  curtains: 0,
  denRoom: false,
  premiumHardware: false,
};

/* Control limits, as on the old page. */
export const ROOMS_MIN = 1;
export const ROOMS_MAX = 10;
export const CURTAINS_MIN = 0;
export const CURTAINS_MAX = 20;

export function parseCsvItems(csvText: string): ItemData[] {
  const lines = csvText.split(/\r?\n/);
  if (lines.length <= 1) return [];
  const items: ItemData[] = [];

  for (let i = 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line) continue;
    const cols: string[] = [];
    let cell = '';
    let inQuotes = false;
    for (let j = 0; j < line.length; j += 1) {
      const ch = line[j];
      if (ch === '"') {
        const next = line[j + 1];
        if (next === '"') {
          cell += '"';
          j += 1;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        cols.push(cell);
        cell = '';
      } else {
        cell += ch;
      }
    }
    cols.push(cell);

    const id = cols[0] || '';
    const name = cols[1] || '';
    const purchaseRateStr = cols[3] || '';
    const sellingRateStr = cols[5] || '';
    const unit = cols[7] || 'pcs';

    const purchaseRate = parseFloat(purchaseRateStr.replace(/[^\d.]/g, ''));
    const sellingRate = parseFloat(sellingRateStr.replace(/[^\d.]/g, ''));

    if (name && Number.isFinite(sellingRate) && sellingRate > 0) {
      items.push({ id, name, purchaseRate, sellingRate, unit });
    }
  }
  return items;
}

/* The catalogue, parsed once. */
export const CATALOGUE: ItemData[] = parseCsvItems(itemsCsv);

export function mapConsultancyByPincode(pincode: string): number {
  const pin = (pincode || '').trim();
  if (/^734\d{3}$/.test(pin)) return 20000; // Siliguri & nearby (Darjeeling district)
  if (/^(735|736|737)\d{3}$/.test(pin)) return 30000; // ~50-200km radius
  return 50000; // Rest of India
}

export function isValidPincode(pincode: string): boolean {
  return /^\d{6}$/.test(pincode.trim());
}

export function estimateItems(allItems: ItemData[], state: EstimatorState): EstimatedItem[] {
  const estimated: EstimatedItem[] = [];

  // Helper to find and add items
  const addItem = (namePattern: string, quantity: number, extraCost: number = 0) => {
    const item = allItems.find(i => i.name.toLowerCase().includes(namePattern.toLowerCase()));
    if (item) {
      const adjustedRate = item.sellingRate + extraCost;
      estimated.push({
        item: extraCost > 0 ? { ...item, sellingRate: adjustedRate, name: `${item.name} (with holder)` } : item,
        quantity,
        totalPrice: adjustedRate * quantity
      });
    }
  };

  // Count total M3 hubs needed
  let hubCount = 0;

  // Add hub (always needed if any smart device is selected) - single M3 hub standard
  if (state.lightingType !== 'none' || state.security || state.video) {
    hubCount = 1;
    addItem('Hub M3', 1);
  }

  // Den room gets its own M3 hub
  if (state.denRoom) {
    hubCount += 1;
  }

  // Add one temperature sensor for each M3 hub
  if (hubCount > 0) {
    addItem('Temperature and Humidity Sensor T1', hubCount);
  }

  // Lighting items based on type - 8 lights per room
  if (state.lightingType === 'smart-lights') {
    // GU10 bulbs: 8 per room with 2000 holder cost per bulb
    // All bulbs are CCT (no RGB except in den room)
    const totalLights = state.rooms * 8;

    addItem('LED Bulb T2 CCT GU10', totalLights, 2000);

    if (state.premiumHardware) {
      addItem('Track Lights H1 Spotlight', state.rooms);
    }
  } else if (state.lightingType === 'smart-switches') {
    // 3 switches per room + 6 more for living spaces
    const totalSwitches = (state.rooms * 3) + 6;

    // Distribute between single, double, triple, and quad switches
    addItem('Smart Wall Switch Z1 Pro Single', Math.ceil(totalSwitches * 0.2));
    addItem('Smart Wall Switch Z1 Pro Double', Math.ceil(totalSwitches * 0.4));
    addItem('Smart Wall Switch Z1 Pro Triple', Math.ceil(totalSwitches * 0.25));
    addItem('Smart Wall Switch Z1 Pro Quad', Math.ceil(totalSwitches * 0.15));

    if (state.premiumHardware) {
      addItem('Display Switch V1', Math.ceil(state.rooms / 2));
    }
  } else if (state.lightingType === 'smart-relays') {
    // 3 relay modules per room + 6 more for living spaces (same logic as switches)
    const totalRelays = (state.rooms * 3) + 6;

    // Mix of dual and single relay modules
    const dualCount = Math.ceil(totalRelays * 0.6);
    const singleCount = totalRelays - dualCount;

    addItem('Dual Relay Module T2', dualCount);
    addItem('Single Switch Module T1', singleCount);
  }

  // Security items (merged with door lock)
  if (state.security) {
    addItem('Motion and Light Sensor P2', state.rooms);
    if (state.premiumHardware) {
      addItem('Presence Sensor FP2', Math.ceil(state.rooms / 2));
    } else {
      addItem('Presence Sensor FP1E', Math.ceil(state.rooms / 2));
    }

    // Door lock and Video Doorbell
    if (state.premiumHardware) {
      addItem('Smart Lock D200i', 1);
    } else {
      addItem('Smart Lock U100', 1);
    }
    addItem('Doorbell Camera Hub G410 Select', 1);
  }

  // Video/Camera - Add 2 cameras inside the house (always E1)
  if (state.video) {
    addItem('Camera E1', 2);
  }

  // Siri and Multi Zone Audio - HomePod for each room + 2 HomePod mini
  if (state.voice) {
    // HomePod: 32,900 each (Apple retail price in India)
    // HomePod mini: 10,900 each (Apple retail price in India)
    const homePodRate = 32900;
    const homePodMiniRate = 10900;

    estimated.push({
      item: { id: 'HOMEPOD', name: 'Apple HomePod', purchaseRate: homePodRate, sellingRate: homePodRate, unit: 'pcs' },
      quantity: state.rooms,
      totalPrice: homePodRate * state.rooms
    });

    estimated.push({
      item: { id: 'HOMEPOD_MINI', name: 'Apple HomePod mini', purchaseRate: homePodMiniRate, sellingRate: homePodMiniRate, unit: 'pcs' },
      quantity: 2,
      totalPrice: homePodMiniRate * 2
    });
  }

  // Curtains
  if (state.curtainsEnabled && state.curtains > 0) {
    if (state.premiumHardware) {
      addItem('Curtain Controller C3', state.curtains);
    } else {
      addItem('Curtain Controller Zigbee', state.curtains);
    }
  }

  // Den Room
  if (state.denRoom) {
    addItem('LED Strip T1', 1);
    addItem('LED Strip T1 Extension Kit', 5); // 5x 1m strips
    addItem('LED Bulb T2 RGB GU10', 6, 2000); // 6 RGB GU10 bulbs with holders
    addItem('Cube T1 Pro', 1);
    addItem('Magic Switch S1E', 1);
    addItem('Hub M3', 1);
    if (state.premiumHardware) {
      addItem('Presence Sensor FP2', 1);
    } else {
      addItem('Presence Sensor FP1E', 1);
    }

    // Apple TV 4K (Ethernet) - 14,900 (Apple retail price in India)
    const appleTvRate = 14900;
    estimated.push({
      item: { id: 'APPLETV_4K', name: 'Apple TV 4K (Ethernet)', purchaseRate: appleTvRate, sellingRate: appleTvRate, unit: 'pcs' },
      quantity: 1,
      totalPrice: appleTvRate
    });
  }

  return estimated;
}

/* The ledger: hardware, GST, installation, consultancy and the total, as a low and a high figure. */
export function computeBreakdown(estimatedItems: EstimatedItem[], pincode: string): Breakdown {
  const itemsSubtotal = estimatedItems.reduce((sum, item) => sum + item.totalPrice, 0);
  const itemsLow = Math.round(itemsSubtotal);
  const itemsHigh = Math.round(itemsSubtotal * 1.15); // 15% variance for optional upgrades
  const gstLow = Math.round(itemsLow * 0.18); // 9% CGST + 9% SGST
  const gstHigh = Math.round(itemsHigh * 0.18);
  const installationLow = Math.round(itemsLow * 0.2); // 20% of selling price of items
  const installationHigh = Math.round(itemsHigh * 0.2);
  const consultancy = mapConsultancyByPincode(pincode);
  const totalLow = Math.round(itemsLow + gstLow + installationLow + consultancy);
  const totalHigh = Math.round(itemsHigh + gstHigh + installationHigh + consultancy);
  return {
    itemsLow,
    itemsHigh,
    gstLow,
    gstHigh,
    installationLow,
    installationHigh,
    consultancy,
    totalLow,
    totalHigh
  };
}

/* One call for the page: the items and the ledger for a state and pincode. */
export function estimate(state: EstimatorState, pincode: string) {
  const items = estimateItems(CATALOGUE, state);
  return { items, breakdown: computeBreakdown(items, pincode) };
}

/* Phasing (decision flow, draft until the founder confirms the terms): phase one is the same home priced with
   fewer rooms, by the same rules above; phase two is the rest of the whole home, so the two always add up to
   the whole-home total and the consultancy fee is counted once, in phase one. */
export function phase(state: EstimatorState, pincode: string, roomsInPhaseOne: number) {
  const whole = estimate(state, pincode).breakdown;
  const one = estimate({ ...state, rooms: roomsInPhaseOne }, pincode).breakdown;
  return {
    one,
    whole,
    laterLow: whole.totalLow - one.totalLow,
    laterHigh: whole.totalHigh - one.totalHigh,
  };
}

/* Money: "₹" and Indian grouping, as the old page's formatINR (en-IN, no decimals). */
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const inrRange = (a: number, b: number) => (a === b ? inr(a) : `${inr(a)} to ${inr(b)}`);

/* Which consultancy tier a pincode falls in, in words, for ledger labels. */
export function consultancyLabel(pincode: string): string {
  const pin = pincode.trim();
  if (/^734\d{3}$/.test(pin)) return '734 pincodes';
  if (/^(735|736|737)\d{3}$/.test(pin)) return `${pin.slice(0, 3)} pincodes`;
  return 'rest of India';
}
