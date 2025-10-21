import { useEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { IndianRupee, Home, Video, Mic, Sparkles, Calculator, ArrowRight, Lock } from 'lucide-react';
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
  if (/^(735|736|737)\d{3}$/.test(pin)) return 30000; // ~50–200km radius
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
    // GU10 bulbs: 8 per room with ₹2000 holder cost per bulb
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
    // HomePod: ₹32,900 each (Apple retail price in India)
    // HomePod mini: ₹10,900 each (Apple retail price in India)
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
    
    // Apple TV 4K (Ethernet) - ₹14,900 (Apple retail price in India)
    const appleTvRate = 14900;
    estimated.push({
      item: { id: 'APPLETV_4K', name: 'Apple TV 4K (Ethernet)', purchaseRate: appleTvRate, sellingRate: appleTvRate, unit: 'pcs' },
      quantity: 1,
      totalPrice: appleTvRate
    });
  }

  return estimated;
}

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
    <div className="min-h-screen pt-32 pb-20 px-6 bg-black">
      <div className="max-w-5xl mx-auto">
        <div className="page-title text-center mb-16">
          <h1 className="text-6xl md:text-7xl font-semibold text-white mb-6">Pricing</h1>
          <p className="text-xl text-neutral-400 font-light max-w-3xl mx-auto leading-relaxed">
            Every home is unique. Provide your pincode and preferences to get an estimate. We calculate using our internal price list, add GST on items, installation, and consultancy based on area.
          </p>
        </div>

        <div className="estimator-card p-8 bg-neutral-900 border border-neutral-800 rounded-3xl">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-neutral-400 mb-2">Area Pincode</label>
                <input
                  type="tel"
                  inputMode="numeric"
                  pattern="\\d{6}"
                  value={pincode}
                  onChange={(e) => { setPincode(e.target.value); }}
                  placeholder="Enter 6-digit pincode"
                  className="w-full bg-neutral-800/70 border border-neutral-700 rounded-2xl py-3 px-4 text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
                />
                {!validPincode && pincode.length > 0 && (
                  <div className="mt-1 text-xs text-red-400">Please enter a valid 6-digit Indian pincode.</div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-neutral-400">Number of rooms</label>
                  <span className="text-white font-medium">{state.rooms}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={state.rooms}
                  onChange={(e) => { setState((s) => ({ ...s, rooms: Number(e.target.value) })); }}
                  className="w-full accent-white"
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-400 mb-3">Lighting Automation Type</label>
                <div className="grid gap-3 mb-4">
                  <button
                    type="button"
                    onClick={() => setState((s) => ({ ...s, lightingType: 'none' }))}
                    className={`p-4 rounded-2xl border transition-all duration-300 text-left ${
                      state.lightingType === 'none' ? 'border-white bg-neutral-800/60 text-white' : 'border-neutral-700 bg-neutral-900 text-neutral-400 hover:border-neutral-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">No Lighting Automation</span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setState((s) => ({ ...s, lightingType: 'smart-lights' }))}
                    className={`p-4 rounded-2xl border transition-all duration-300 text-left ${
                      state.lightingType === 'smart-lights' ? 'border-white bg-neutral-800/60 text-white' : 'border-neutral-700 bg-neutral-900 text-neutral-400 hover:border-neutral-600'
                    }`}
                  >
                    <div className="mb-2">
                      <span className="font-medium">Smart Lights</span>
                    </div>
                    <p className="text-xs text-neutral-500">Max customisation with colors, temperature & brightness. Includes bulbs with holders.</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setState((s) => ({ ...s, lightingType: 'smart-switches' }))}
                    className={`p-4 rounded-2xl border transition-all duration-300 text-left ${
                      state.lightingType === 'smart-switches' ? 'border-white bg-neutral-800/60 text-white' : 'border-neutral-700 bg-neutral-900 text-neutral-400 hover:border-neutral-600'
                    }`}
                  >
                    <div className="mb-2">
                      <span className="font-medium">Smart Switches</span>
                    </div>
                    <p className="text-xs text-neutral-500">Choose your own lights. Note: Lighting fixtures cost extra.</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setState((s) => ({ ...s, lightingType: 'smart-relays' }))}
                    className={`p-4 rounded-2xl border transition-all duration-300 text-left ${
                      state.lightingType === 'smart-relays' ? 'border-white bg-neutral-800/60 text-white' : 'border-neutral-700 bg-neutral-900 text-neutral-400 hover:border-neutral-600'
                    }`}
                  >
                    <div className="mb-2">
                      <span className="font-medium">Smart Relays</span>
                    </div>
                    <p className="text-xs text-neutral-500">Best for retrofits. Note: Lighting & switches cost extra.</p>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ToggleCard
                  active={state.security}
                  onClick={() => { toggle('security'); }}
                  icon={<Lock className="w-5 h-5" />}
                  title="Security & Door Lock"
                />
                <ToggleCard
                  active={state.video}
                  onClick={() => { toggle('video'); }}
                  icon={<Video className="w-5 h-5" />}
                  title="HomeKit Video"
                />
                <ToggleCard
                  active={state.voice}
                  onClick={() => { toggle('voice'); }}
                  icon={<Mic className="w-5 h-5" />}
                  title="Siri & Multi Zone Audio"
                />
                <ToggleCard
                  active={state.curtainsEnabled}
                  onClick={() => { toggle('curtainsEnabled'); }}
                  icon={<Home className="w-5 h-5" />}
                  title="Curtains"
                />
              </div>

              {state.curtainsEnabled && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-neutral-400">Number of automated curtains</label>
                    <span className="text-white font-medium">{state.curtains}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={20}
                    value={state.curtains}
                    onChange={(e) => { setState((s) => ({ ...s, curtains: Number(e.target.value) })); }}
                    className="w-full accent-white"
                  />
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-neutral-800/60 rounded-2xl border border-neutral-700">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-white" />
                    <div>
                      <div className="text-white text-sm">Premium hardware</div>
                      <div className="text-neutral-500 text-xs">Designer switches, hubs</div>
                    </div>
                  </div>
                  <button
                    onClick={() => { toggle('premiumHardware'); }}
                    className={`w-12 h-7 rounded-full transition-colors duration-300 ${state.premiumHardware ? 'bg-white' : 'bg-neutral-700'}`}
                    aria-pressed={state.premiumHardware}
                  >
                    <span className={`block w-6 h-6 bg-black rounded-full mt-0.5 transition-transform duration-300 ${state.premiumHardware ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-neutral-800/60 rounded-2xl border border-neutral-700">
                  <div className="flex items-center gap-3">
                    <Home className="w-5 h-5 text-white" />
                    <div>
                      <div className="text-white text-sm">Den Room</div>
                      <div className="text-neutral-500 text-xs">Strip lights, cube, hub & more</div>
                    </div>
                  </div>
                  <button
                    onClick={() => { toggle('denRoom'); }}
                    className={`w-12 h-7 rounded-full transition-colors duration-300 ${state.denRoom ? 'bg-white' : 'bg-neutral-700'}`}
                    aria-pressed={state.denRoom}
                  >
                    <span className={`block w-6 h-6 bg-black rounded-full mt-0.5 transition-transform duration-300 ${state.denRoom ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {validPincode && (
                <>
                  <div className="p-6 bg-neutral-800/50 rounded-2xl border border-neutral-700 max-h-[600px] overflow-y-auto">
                    <div className="flex items-center gap-2 text-neutral-400 text-sm mb-4"><Calculator className="w-4 h-4" /> Detailed Item Breakdown</div>
                    
                    {estimatedItems.length > 0 ? (
                      <>
                        <div className="space-y-2 mb-4">
                          {estimatedItems.map((estItem, idx) => (
                            <div key={idx} className="flex justify-between items-start text-xs p-3 bg-neutral-900/50 rounded-lg">
                              <div className="flex-1">
                                <div className="text-white font-medium">{estItem.item.name}</div>
                                <div className="text-neutral-500 mt-1">
                                  {formatINR(estItem.item.sellingRate)} × {estItem.quantity} {estItem.item.unit}
                                </div>
                              </div>
                              <div className="text-white font-semibold ml-4">
                                {formatINR(estItem.totalPrice)}
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {state.lightingType === 'smart-switches' && (
                          <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg mb-4">
                            <div className="text-yellow-400 text-xs font-semibold mb-1">⚠️ ADDITIONAL COSTS</div>
                            <div className="text-yellow-200 text-xs">
                              Lighting fixtures and bulbs are not included in this estimate. These charges will be borne by the client separately.
                            </div>
                          </div>
                        )}
                        
                        {state.lightingType === 'smart-relays' && (
                          <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg mb-4">
                            <div className="text-yellow-400 text-xs font-semibold mb-1">⚠️ ADDITIONAL COSTS</div>
                            <div className="text-yellow-200 text-xs">
                              Lighting fixtures, bulbs, and physical switches are not included in this estimate. These charges will be borne by the client separately.
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-neutral-500 text-sm py-4 text-center">
                        Select features to see estimated items
                      </div>
                    )}

                    <div className="space-y-3 pt-4 border-t border-neutral-700">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-neutral-400">Subtotal (excl. GST)</span>
                        <span className="text-white font-medium">{formatINR(breakdown.itemsLow)}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-neutral-400">GST (18%)</span>
                        <span className="text-white font-medium">{formatINR(breakdown.gstLow)} – {formatINR(breakdown.gstHigh)}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-neutral-400">Installation & Integration</span>
                        <span className="text-white font-medium">{formatINR(breakdown.installationLow)} – {formatINR(breakdown.installationHigh)}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-neutral-400">Consultancy Fee</span>
                        <span className="text-white font-medium">{formatINR(breakdown.consultancy)}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-neutral-700 mt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-neutral-400 text-sm">Estimated Total</span>
                      </div>
                      <div className="text-3xl md:text-4xl font-semibold text-white flex items-center gap-2">
                        <IndianRupee className="w-6 h-6" />
                        <span>{formatINR(breakdown.totalLow)} – {formatINR(breakdown.totalHigh)}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 text-xs text-neutral-500">
                      Final quote after site assessment. All prices are indicative and subject to change based on actual requirements.
                    </div>
                  </div>
                </>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="group flex-1 px-8 py-4 bg-white text-black rounded-full font-medium text-lg hover:bg-neutral-200 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Book Free Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="flex-1 px-8 py-4 bg-transparent border-2 border-neutral-600 text-white rounded-full font-medium text-lg hover:border-neutral-400 transition-all duration-300 text-center"
                >
                  Download Sample Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleCard({ active, onClick, icon, title }: { active: boolean; onClick: () => void; icon: React.ReactNode; title: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`p-4 rounded-2xl border transition-all duration-300 text-left ${
        active ? 'border-white bg-neutral-800/60 text-white' : 'border-neutral-700 bg-neutral-900 text-neutral-400 hover:border-neutral-600'
      }`}
      aria-pressed={active}
    >
      <div className="flex items-center gap-3">
        <span className="text-white">{icon}</span>
        <span className="font-medium">{title}</span>
      </div>
    </button>
  );
}
