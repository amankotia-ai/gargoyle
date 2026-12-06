import { Helmet } from 'react-helmet-async';
import { useEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { IndianRupee, Home, Video, Mic, Sparkles, Calculator, ArrowRight, Lock, AlertTriangle, Lightbulb, ToggleLeft, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import itemsCsv from '../../Items.csv?raw';

type LightingType = 'none' | 'smart-lights' | 'smart-switches' | 'smart-relays';

type EstimatorState = {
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

type ItemData = {
  id: string;
  name: string;
  purchaseRate: number;
  sellingRate: number;
  unit: string;
};

function parseCsvItems(csvText: string): ItemData[] {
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

function mapConsultancyByPincode(pincode: string): number {
  const pin = (pincode || '').trim();
  if (/^734\d{3}$/.test(pin)) return 20000; // Siliguri & nearby (Darjeeling district)
  if (/^(735|736|737)\d{3}$/.test(pin)) return 30000; // ~50-200km radius
  return 50000; // Rest of India
}

type EstimatedItem = {
  item: ItemData;
  quantity: number;
  totalPrice: number;
};

function estimateItems(allItems: ItemData[], state: EstimatorState): EstimatedItem[] {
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

/* ------------------------------------------------------------------ */
/*  Lighting type config                                               */
/* ------------------------------------------------------------------ */
const lightingOptions: { key: LightingType; label: string; desc?: string; icon: React.ReactNode }[] = [
  { key: 'none', label: 'No Lighting Automation', icon: <Lightbulb className="w-5 h-5" /> },
  { key: 'smart-lights', label: 'Smart Lights', desc: 'Max customisation with colors, temperature & brightness. Includes bulbs with holders.', icon: <Lightbulb className="w-5 h-5" /> },
  { key: 'smart-switches', label: 'Smart Switches', desc: 'Choose your own lights. Note: Lighting fixtures cost extra.', icon: <ToggleLeft className="w-5 h-5" /> },
  { key: 'smart-relays', label: 'Smart Relays', desc: 'Best for retrofits. Note: Lighting & switches cost extra.', icon: <Zap className="w-5 h-5" /> },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function Pricing() {
  const [state, setState] = useState<EstimatorState>({
    rooms: 3,
    lightingType: 'smart-lights',
    security: true,
    video: false,
    voice: true,
    curtainsEnabled: false,
    curtains: 0,
    denRoom: false,
    premiumHardware: false,
  });
  const [pincode, setPincode] = useState('');
  const [allItems, setAllItems] = useState<ItemData[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.page-title', { y: 60, opacity: 0, duration: 1, ease: 'power4.out' });
      gsap.from('.estimator-card', { y: 80, opacity: 0, duration: 1, ease: 'power4.out', delay: 0.2 });
    });
    return () => ctx.revert();
  }, []);

  // Inject Product structured data for AI discoverability
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'pricing-product-schema';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      'name': 'Gargoyle Smart Home Hardware Catalog',
      'description': 'Apple HomeKit-compatible smart home devices installed by Gargoyle — Aqara hubs, switches, sensors, cameras, locks, and Apple HomePod/TV.',
      'url': 'https://gargoyle.in/pricing',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'item': {
            '@type': 'Product',
            'name': 'Aqara Hub M3',
            'description': 'Central smart home hub supporting Zigbee 3.0 and Matter. Required for all Aqara device installations.',
            'brand': { '@type': 'Brand', 'name': 'Aqara' },
            'category': 'Smart Home Hubs',
          },
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'item': {
            '@type': 'Product',
            'name': 'Aqara Smart Wall Switch Z1 Pro',
            'description': 'HomeKit-compatible smart wall switch available in single, double, triple, and quad-gang configurations.',
            'brand': { '@type': 'Brand', 'name': 'Aqara' },
            'category': 'Smart Switches',
          },
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'item': {
            '@type': 'Product',
            'name': 'Aqara Dual Relay Module T2',
            'description': 'Retrofit-friendly smart relay module that fits behind existing switches for invisible smart home control.',
            'brand': { '@type': 'Brand', 'name': 'Aqara' },
            'category': 'Smart Relays',
          },
        },
        {
          '@type': 'ListItem',
          'position': 4,
          'item': {
            '@type': 'Product',
            'name': 'Aqara LED Bulb T2 GU10',
            'description': 'HomeKit-compatible GU10 smart LED bulb with colour temperature and RGB control.',
            'brand': { '@type': 'Brand', 'name': 'Aqara' },
            'category': 'Smart Lighting',
          },
        },
        {
          '@type': 'ListItem',
          'position': 5,
          'item': {
            '@type': 'Product',
            'name': 'Aqara Presence Sensor FP2',
            'description': 'Advanced mmWave presence sensor with zone detection for HomeKit automation.',
            'brand': { '@type': 'Brand', 'name': 'Aqara' },
            'category': 'Sensors',
          },
        },
        {
          '@type': 'ListItem',
          'position': 6,
          'item': {
            '@type': 'Product',
            'name': 'Aqara Camera E1',
            'description': 'Indoor security camera with HomeKit Secure Video support and on-device processing.',
            'brand': { '@type': 'Brand', 'name': 'Aqara' },
            'category': 'Security Cameras',
          },
        },
        {
          '@type': 'ListItem',
          'position': 7,
          'item': {
            '@type': 'Product',
            'name': 'Aqara Smart Lock D200i',
            'description': 'Premium fingerprint smart lock with HomeKit integration for keyless entry.',
            'brand': { '@type': 'Brand', 'name': 'Aqara' },
            'category': 'Smart Locks',
          },
        },
        {
          '@type': 'ListItem',
          'position': 8,
          'item': {
            '@type': 'Product',
            'name': 'Apple HomePod',
            'description': 'Smart speaker and HomeKit hub for Siri voice control and multi-zone AirPlay 2 audio.',
            'brand': { '@type': 'Brand', 'name': 'Apple' },
            'category': 'Voice Control & Audio',
            'offers': { '@type': 'Offer', 'price': '32900', 'priceCurrency': 'INR' },
          },
        },
        {
          '@type': 'ListItem',
          'position': 9,
          'item': {
            '@type': 'Product',
            'name': 'Apple HomePod mini',
            'description': 'Compact smart speaker and HomeKit hub for Siri control in every room.',
            'brand': { '@type': 'Brand', 'name': 'Apple' },
            'category': 'Voice Control & Audio',
            'offers': { '@type': 'Offer', 'price': '10900', 'priceCurrency': 'INR' },
          },
        },
        {
          '@type': 'ListItem',
          'position': 10,
          'item': {
            '@type': 'Product',
            'name': 'Aqara Curtain Controller C3',
            'description': 'Motorised curtain controller with HomeKit and Siri support for automated curtain control.',
            'brand': { '@type': 'Brand', 'name': 'Aqara' },
            'category': 'Curtain Automation',
          },
        },
      ],
    });
    document.head.appendChild(script);
    return () => {
      const el = document.getElementById('pricing-product-schema');
      if (el) el.remove();
    };
  }, []);

  useEffect(() => {
    const items = parseCsvItems(itemsCsv);
    setAllItems(items);
  }, []);

  const estimatedItems = useMemo(() => {
    return estimateItems(allItems, state);
  }, [allItems, state]);

  const breakdown = useMemo(() => {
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
  }, [estimatedItems, pincode]);

  const formatINR = (n: number) => n.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

  const toggle = (key: keyof EstimatorState) => setState((s) => ({ ...s, [key]: !s[key] }));

  const validPincode = /^\d{6}$/.test(pincode.trim());

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Smart Home Pricing Estimator — Gargoyle HomeKit India</title>
        <meta name="description" content="Get an instant estimate for your Apple HomeKit smart home in India. Configure rooms, lighting, security, cameras, and more. Transparent pricing, no hidden costs." />
      </Helmet>
      {/* ============================================================ */}
      {/* HERO SECTION -- Light                                        */}
      {/* ============================================================ */}
      <section className="bg-[#F1EEE6] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto page-title text-center">
          <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 mb-6">
            Transparent Pricing
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-normal uppercase tracking-normal leading-[0.95] text-[#2A2D30] mb-8">
            Pricing
          </h1>
          <p className="text-[17px] font-light tracking-wide leading-relaxed text-[#2A2D30]/80 max-w-2xl mx-auto">
            Every home is unique. Provide your pincode and preferences to get an estimate.
            We calculate using our internal price list, add GST on items, installation, and
            consultancy based on your area.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ESTIMATOR SECTION -- Dark                                    */}
      {/* ============================================================ */}
      <section className="bg-black py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="estimator-card">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* ---- Left: Controls ---- */}
              <div className="space-y-10">
                {/* Pincode */}
                <div className="group">
                  <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-2">
                    Area Pincode
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="\\d{6}"
                    value={pincode}
                    onChange={(e) => { setPincode(e.target.value); }}
                    placeholder="Enter 6-digit pincode"
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#F1EEE6]/[0.08] text-[#F1EEE6]/90 font-light tracking-[0.01em] text-[16px] placeholder-[#F1EEE6]/15 focus:outline-none focus:border-[#F1EEE6]/25 transition-all duration-500"
                  />
                  {!validPincode && pincode.length > 0 && (
                    <div className="mt-2 text-[11px] tracking-wide text-red-400/80">
                      Please enter a valid 6-digit Indian pincode.
                    </div>
                  )}
                </div>

                {/* Room slider */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65">
                      Number of Rooms
                    </label>
                    <span className="text-[#F1EEE6] text-sm font-light">{state.rooms}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={state.rooms}
                    onChange={(e) => { setState((s) => ({ ...s, rooms: Number(e.target.value) })); }}
                    className="w-full h-1 rounded-full appearance-none bg-[#F1EEE6]/[0.08] accent-[#F1EEE6]"
                  />
                </div>

                {/* Lighting type */}
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 mb-4">
                    Lighting Automation Type
                  </label>
                  <div className="grid gap-3">
                    {lightingOptions.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setState((s) => ({ ...s, lightingType: opt.key }))}
                        className={`relative p-5 rounded-2xl border transition-all duration-500 text-left overflow-hidden ${
                          state.lightingType === opt.key
                            ? 'border-[#F1EEE6]/20 text-[#F1EEE6]'
                            : 'border-[#F1EEE6]/[0.06] text-[#F1EEE6]/65 hover:border-[#F1EEE6]/15'
                        }`}
                      >
                        {state.lightingType === opt.key && (
                          <div className="absolute inset-0 bg-gradient-to-br from-[#F1EEE6]/[0.06] to-transparent" />
                        )}
                        <div className="relative flex items-center gap-4">
                          <span className="shrink-0">{opt.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium">{opt.label}</span>
                              {state.lightingType === opt.key && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#F1EEE6]" />
                              )}
                            </div>
                            {opt.desc && (
                              <p className="text-[13px] mt-1 text-[#F1EEE6]/65 font-light leading-relaxed">
                                {opt.desc}
                              </p>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Feature toggle cards */}
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 mb-4">
                    Features
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <DarkToggleCard
                      active={state.security}
                      onClick={() => { toggle('security'); }}
                      icon={<Lock className="w-5 h-5" />}
                      title="Security & Door Lock"
                    />
                    <DarkToggleCard
                      active={state.video}
                      onClick={() => { toggle('video'); }}
                      icon={<Video className="w-5 h-5" />}
                      title="HomeKit Video"
                    />
                    <DarkToggleCard
                      active={state.voice}
                      onClick={() => { toggle('voice'); }}
                      icon={<Mic className="w-5 h-5" />}
                      title="Siri & Multi Zone Audio"
                    />
                    <DarkToggleCard
                      active={state.curtainsEnabled}
                      onClick={() => { toggle('curtainsEnabled'); }}
                      icon={<Home className="w-5 h-5" />}
                      title="Curtains"
                    />
                  </div>
                </div>

                {/* Curtains slider */}
                {state.curtainsEnabled && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65">
                        Number of Automated Curtains
                      </label>
                      <span className="text-[#F1EEE6] text-sm font-light">{state.curtains}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={20}
                      value={state.curtains}
                      onChange={(e) => { setState((s) => ({ ...s, curtains: Number(e.target.value) })); }}
                      className="w-full h-1 rounded-full appearance-none bg-[#F1EEE6]/[0.08] accent-[#F1EEE6]"
                    />
                  </div>
                )}

                {/* Premium hardware & Den Room toggles */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Sparkles className="w-5 h-5 text-[#F1EEE6]/65" />
                      <div>
                        <div className="text-[#F1EEE6] text-sm font-light">Premium hardware</div>
                        <div className="text-[#F1EEE6]/40 text-[12px] font-light mt-0.5">Designer switches, hubs</div>
                      </div>
                    </div>
                    <button
                      onClick={() => { toggle('premiumHardware'); }}
                      className={`relative w-12 h-7 rounded-full transition-all duration-500 ${state.premiumHardware ? 'bg-[#F1EEE6]' : 'bg-[#F1EEE6]/15'}`}
                      aria-pressed={state.premiumHardware}
                    >
                      <span className={`absolute top-1 w-5 h-5 bg-[#2A2D30] rounded-full shadow-sm transition-all duration-500 ${state.premiumHardware ? 'left-6' : 'left-1'}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Home className="w-5 h-5 text-[#F1EEE6]/65" />
                      <div>
                        <div className="text-[#F1EEE6] text-sm font-light">Den Room</div>
                        <div className="text-[#F1EEE6]/40 text-[12px] font-light mt-0.5">Strip lights, cube, hub & more</div>
                      </div>
                    </div>
                    <button
                      onClick={() => { toggle('denRoom'); }}
                      className={`relative w-12 h-7 rounded-full transition-all duration-500 ${state.denRoom ? 'bg-[#F1EEE6]' : 'bg-[#F1EEE6]/15'}`}
                      aria-pressed={state.denRoom}
                    >
                      <span className={`absolute top-1 w-5 h-5 bg-[#2A2D30] rounded-full shadow-sm transition-all duration-500 ${state.denRoom ? 'left-6' : 'left-1'}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* ---- Right: Breakdown ---- */}
              <div className="space-y-8">
                {validPincode && (
                  <div className="p-8 bg-[#171717] rounded-2xl border border-[#262626] max-h-[700px] overflow-y-auto">
                    <div className="flex items-center gap-3 mb-6">
                      <Calculator className="w-4 h-4 text-[#A3A3A3]" />
                      <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#A3A3A3]">
                        Detailed Item Breakdown
                      </span>
                    </div>

                    {estimatedItems.length > 0 ? (
                      <>
                        <div className="space-y-2 mb-6">
                          {estimatedItems.map((estItem, idx) => (
                            <div
                              key={idx}
                              className="flex justify-between items-start p-4 bg-[#262626]/50 rounded-xl"
                            >
                              <div className="flex-1 min-w-0">
                                <div className="text-[#F1EEE6] text-[13px] font-light">{estItem.item.name}</div>
                                <div className="text-[#737373] text-[12px] font-light mt-1">
                                  {formatINR(estItem.item.sellingRate)} x {estItem.quantity} {estItem.item.unit}
                                </div>
                              </div>
                              <div className="text-[#F1EEE6] text-[13px] font-medium ml-4 shrink-0">
                                {formatINR(estItem.totalPrice)}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Warning: smart switches */}
                        {state.lightingType === 'smart-switches' && (
                          <div className="relative overflow-hidden rounded-2xl border border-[#F1EEE6]/[0.06] mb-6">
                            <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-amber-400/60 via-amber-400/20 to-transparent" />
                            <div className="p-6 pl-7">
                              <div className="flex items-center gap-2 mb-2">
                                <AlertTriangle className="w-4 h-4 text-amber-400/80" />
                                <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-amber-400/80">
                                  Additional Costs
                                </span>
                              </div>
                              <p className="text-[13px] font-light leading-relaxed text-[#A3A3A3]">
                                Lighting fixtures and bulbs are not included in this estimate. These charges will be borne by the client separately.
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Warning: smart relays */}
                        {state.lightingType === 'smart-relays' && (
                          <div className="relative overflow-hidden rounded-2xl border border-[#F1EEE6]/[0.06] mb-6">
                            <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-amber-400/60 via-amber-400/20 to-transparent" />
                            <div className="p-6 pl-7">
                              <div className="flex items-center gap-2 mb-2">
                                <AlertTriangle className="w-4 h-4 text-amber-400/80" />
                                <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-amber-400/80">
                                  Additional Costs
                                </span>
                              </div>
                              <p className="text-[13px] font-light leading-relaxed text-[#A3A3A3]">
                                Lighting fixtures, bulbs, and physical switches are not included in this estimate. These charges will be borne by the client separately.
                              </p>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-[#737373] text-[15px] font-light py-8 text-center">
                        Select features to see estimated items
                      </div>
                    )}

                    {/* Summary rows */}
                    <div className="space-y-4 pt-6 border-t border-[#262626]">
                      <div className="flex justify-between items-center">
                        <span className="text-[#A3A3A3] text-[13px] font-light">Subtotal (excl. GST)</span>
                        <span className="text-[#F1EEE6] text-[13px] font-light">{formatINR(breakdown.itemsLow)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#A3A3A3] text-[13px] font-light">GST (18%)</span>
                        <span className="text-[#F1EEE6] text-[13px] font-light">{formatINR(breakdown.gstLow)} -- {formatINR(breakdown.gstHigh)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#A3A3A3] text-[13px] font-light">Installation & Integration</span>
                        <span className="text-[#F1EEE6] text-[13px] font-light">{formatINR(breakdown.installationLow)} -- {formatINR(breakdown.installationHigh)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#A3A3A3] text-[13px] font-light">Consultancy Fee</span>
                        <span className="text-[#F1EEE6] text-[13px] font-light">{formatINR(breakdown.consultancy)}</span>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="pt-6 border-t border-[#262626] mt-6">
                      <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#A3A3A3] mb-3">
                        Estimated Total
                      </p>
                      <div className="flex items-baseline gap-1">
                        <IndianRupee className="w-6 h-6 text-[#F1EEE6] shrink-0 relative top-[2px]" />
                        <span className="font-display text-4xl md:text-5xl text-[#F1EEE6] uppercase tracking-tight">
                          {breakdown.totalLow.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[#737373] text-lg font-light mx-2">--</span>
                        <span className="font-display text-4xl md:text-5xl text-[#F1EEE6] uppercase tracking-tight">
                          {breakdown.totalHigh.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <p className="mt-6 text-[12px] font-light leading-relaxed text-[#737373]">
                      Final quote after site assessment. All prices are indicative and subject to change based on actual requirements.
                    </p>
                  </div>
                )}

                {/* CTA buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/contact"
                    className="group flex-1 inline-flex items-center justify-center gap-2 bg-[#F1EEE6] text-[#2A2D30] hover:bg-white hover:shadow-[0_4px_20px_-4px_rgba(241,238,230,0.4)] px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full transition-all duration-500"
                  >
                    Book Free Consultation
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="flex-1 inline-flex items-center justify-center bg-transparent text-[#F1EEE6]/70 border border-[#F1EEE6]/15 hover:border-[#F1EEE6]/40 px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full transition-all duration-500"
                  >
                    Download Sample Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CTA SECTION -- Light                                         */}
      {/* ============================================================ */}
      <section className="bg-[#E6E1D6] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 mb-6">
            Next Steps
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-normal uppercase tracking-normal leading-[1.1] text-[#2A2D30] mb-10">
            Ready to Get<br />Started?
          </h2>
          <p className="text-[17px] font-light tracking-wide leading-relaxed text-[#2A2D30]/80 max-w-xl mx-auto mb-14">
            Book a free consultation and let us design the perfect smart home experience tailored to your space.
          </p>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 bg-[#2A2D30] text-[#F1EEE6] hover:bg-[#1a1c1e] px-8 py-4 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full transition-all duration-500"
          >
            Get in Touch
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Dark Toggle Card                                                   */
/* ------------------------------------------------------------------ */
function DarkToggleCard({ active, onClick, icon, title }: { active: boolean; onClick: () => void; icon: React.ReactNode; title: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative p-5 rounded-2xl border transition-all duration-500 flex items-center gap-4 cursor-pointer overflow-hidden ${
        active
          ? 'border-[#F1EEE6]/20 text-[#F1EEE6]'
          : 'border-[#F1EEE6]/[0.06] text-[#F1EEE6]/65 hover:border-[#F1EEE6]/15'
      }`}
      aria-pressed={active}
    >
      {active && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#F1EEE6]/[0.06] to-transparent" />
      )}
      <span className="relative shrink-0">{icon}</span>
      <div className="relative flex items-center gap-2 min-w-0">
        <span className="text-[13px] font-medium text-left">{title}</span>
        {active && <span className="w-1.5 h-1.5 rounded-full bg-[#F1EEE6] shrink-0" />}
      </div>
    </button>
  );
}
