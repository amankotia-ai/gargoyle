/* Every word on /pricing. Tags: [old] carried over unchanged from src/pages/Pricing.tsx;
   [old, cased] carried over, only put into sentence case or "&" spelled "and";
   [draft] new or rewritten for the new design, for the founder to approve (listed in the build report).
   Design-system drafts (design-system/06-decision-flow.md, component READMEs) are marked [draft, ds]. */
import type { LightingType } from './estimate';

export const meta = {
  // [draft] the old title had an em dash; only the separator changed
  title: 'Smart Home Pricing Estimator | Gargoyle HomeKit India',
  // [old]
  description:
    'Get an instant estimate for your Apple HomeKit smart home in India. Configure rooms, lighting, security, cameras, and more. Transparent pricing, no hidden costs.',
};

export const head = {
  h1: 'Price your home.', // [draft] old h1 was "Pricing"
  // [draft] rewritten from the old lead: "Every home is unique. Provide your pincode and preferences to get an
  // estimate. We calculate using our internal price list, add GST on items, installation, and consultancy based on your area."
  lead: 'Every home is unique. Enter your pincode and what you want in the house to get an estimate.',
  leadMute: 'We price it from our own catalogue, then add GST on the hardware, installation, and consultancy based on your area.',
};

export const steps = ['Estimate', 'Choose a plan', 'Book a visit']; // [draft, ds]
export const back = 'Back'; // [draft]

export const lighting: Record<LightingType, { seg: string; label: string; desc?: string }> = {
  // seg: [draft] short pill labels; label: [old, cased]; desc: [old]
  none: { seg: 'None', label: 'No lighting automation' },
  'smart-lights': { seg: 'Smart lights', label: 'Smart lights', desc: 'Max customisation with colors, temperature & brightness. Includes bulbs with holders.' },
  'smart-switches': { seg: 'Switches', label: 'Smart switches', desc: 'Choose your own lights. Note: Lighting fixtures cost extra.' },
  'smart-relays': { seg: 'Relays', label: 'Smart relays', desc: 'Best for retrofits. Note: Lighting & switches cost extra.' },
};

export const params = {
  pincode: 'Area pincode', // [old, cased]
  pincodePlaceholder: '734001', // [draft] placeholder is an example, not a label (old: "Enter 6-digit pincode")
  pincodeHelp: 'Sets the consultancy fee for your area.', // [draft]
  pincodeError: 'Enter all six digits of your pincode.', // [draft] old: "Please enter a valid 6-digit Indian pincode."
  rooms: 'Rooms', // [draft] old: "Number of Rooms"
  roomsAria: 'Number of rooms', // [old, cased]
  lighting: 'Lighting', // [draft] old: "Lighting Automation Type"
  curtains: 'Curtains', // [old]
  curtainsAria: 'Number of automated curtains', // [old, cased]
  curtainsOff: 'Turn on curtains below', // [draft]
  features: 'Features', // [old]
};

export const toggles = {
  security: { label: 'Security and door lock' }, // [old, cased]
  video: { label: 'HomeKit video' }, // [old, cased]
  voice: { label: 'Siri and multi-zone audio' }, // [old, cased]
  curtainsEnabled: { label: 'Curtains' }, // [old]
  premiumHardware: { label: 'Premium hardware', sub: 'Designer switches, hubs' }, // [old, cased]
  denRoom: { label: 'Den room', sub: 'Strip lights, cube, hub and more' }, // [old, cased]
};

export const plan = {
  key: { lights: 'Lights', sensors: 'Sensors and cameras', hub: 'Hub', door: 'Front door', cams: 'Cameras' }, // [draft]
  scale: 'Schematic, not to scale', // [draft]
  room: 'Room', // [draft]
  den: 'Den', // [draft]
};

export const sheet = {
  devices: 'Devices', // [draft, ds]
  breakdown: 'Breakdown', // [draft, ds]
  empty: 'Select features to see estimated items', // [old]
  subtotal: 'Subtotal (excl. GST)', // [old]
  gst: 'GST (18%)', // [old]
  installation: 'Installation and integration', // [old, cased]
  consultancy: 'Consultancy fee', // [old, cased]
  consultancyPending: 'Enter your pincode', // [draft]
  variance: 'The higher figure allows up to 15% more hardware for optional upgrades.', // [draft] from the old code's comment
  total: 'Indicative price, installed', // [draft, ds] old: "Estimated Total"
  totalPending: 'Enter your pincode for the total', // [draft]
  cta: 'Choose a plan', // [draft] old primary button: "Book Free Consultation" (to /contact)
  note: 'Final quote after site assessment. All prices are indicative and subject to change based on actual requirements.', // [old]
  extraTitle: 'Additional costs', // [old, cased]
  extraSwitches: 'Lighting fixtures and bulbs are not included in this estimate. These charges will be borne by the client separately.', // [old]
  extraRelays: 'Lighting fixtures, bulbs, and physical switches are not included in this estimate. These charges will be borne by the client separately.', // [old]
};

export const planStep = {
  title: 'Choose a plan', // [draft, ds]
  once: { name: 'Everything at once', line: 'One visit, every room done.' }, // [draft, ds]
  phased: { name: 'In two phases', line: 'Start with the rooms you use most.' }, // [draft, ds]
  capOnce: (rooms: string) => `Hardware for ${rooms}`, // [draft, ds]
  capPhase: (k: number, n: number, den: boolean) => `Hardware in phase one, ${k} of ${n} rooms${den ? ' and the den' : ''}`, // [draft, ds]
  roomsN: (n: number) => `${n} ${n === 1 ? 'room' : 'rooms'}`, // [draft]
  rulerText: (k: number, later: string) => `${k} ${k === 1 ? 'room' : 'rooms'} in phase one; about ${later} in phase two`, // [draft]
  about: 'About', // [draft, ds]
  nothingLater: 'Nothing left for later', // [draft, ds]
  gst: 'GST', // [draft, ds]
  installation: 'Installation', // [draft, ds]
  consultancy: 'Consultancy', // [draft, ds]
  totalOnce: 'Total, installed', // [draft, ds]
  totalPhase: 'Phase one, installed', // [draft, ds]
  later: 'Later', // [draft, ds]
  phaseTwo: 'Phase two', // [draft, ds]
  phaseTwoTipLabel: 'How phase two is priced', // [draft, ds]
  phaseTwoTip:
    'The remaining rooms, with GST and installation, at today\'s catalogue prices. Apple and Aqara prices can change before you book it.', // [draft, ds]
  inAllToday: 'in all, at today\'s prices.', // [draft, ds]
  inAllLater: 'in all, whenever you are ready.', // [draft, ds]
  rulerAria: 'Rooms in phase one', // [draft]
  needsTwo: 'Phasing needs two or more rooms. Go back and add a room to split the work.', // [draft]
  cta: 'Choose a day', // [draft]
  // [draft] placeholder, visibly marked on the page until the founder confirms phasing (06-decision-flow, open questions)
  draftNote: 'Phasing terms are a draft for the founder: whether Gargoyle phases installs, and whether phase-two prices are held.',
};

export const visitStep = {
  title: 'Pick a day for the site visit', // [draft, ds]
  // [draft, ds] "We confirm on WhatsApp within four hours" is the one reply-time claim the voice guide allows
  line: (from: string) => `Monday to Saturday, from ${from}. We confirm on WhatsApp within four hours.`,
  earlier: 'Earlier days', // [draft, ds]
  later: 'Later days', // [draft, ds]
  go: 'Book the visit', // [draft, ds]
  next: 'Next, your name and WhatsApp number on the contact page.', // [draft]
  // [draft] placeholder, visibly marked until the founder confirms visit days and notice
  draftNote: 'Visit days are a draft for the founder: Monday to Saturday, with a day\'s notice.',
};

export const context = {
  rooms: (n: number, den: boolean) => `${n} ${n === 1 ? 'room' : 'rooms'}${den ? ' and a den' : ''}`, // [draft]
  pincode: (p: string) => `Pincode ${p}`, // [draft]
  stillAlt: 'The house, drawn with the systems in your estimate switched on', // [draft]
};

export const money = {
  title: 'Where the money goes', // [draft] heading for screen readers only
  // [draft, ds] from the Breakdown component; true for every estimate because GST and installation are fixed shares of hardware
  lead: 'of every installed price, before consultancy, is the hardware itself.',
  leadMute: 'Installation and GST make up the rest.',
  hardware: 'Hardware', // [draft, ds]
  installation: 'Installation', // [draft, ds]
  gst: 'GST', // [draft, ds]
  metricHardware: (rooms: string) => `Hardware, ${rooms}`, // [draft, ds]
  metricInstallation: 'Installation, 20% of hardware', // [draft, ds]
  metricGst: 'GST, 18% on hardware', // [draft, ds]
  tiersTitle: 'Consultancy, by pincode', // [draft]
  tiersLine: 'Set by where the house is, and added once to the total.', // [draft]
  tiers: [
    // [draft] labels; each fee is read from mapConsultancyByPincode with the sample pincode, never typed here
    { where: 'Pincodes starting 734', sample: '734001' },
    { where: 'Pincodes starting 735, 736 or 737', sample: '735101' },
    { where: 'Anywhere else in India', sample: '110001' },
  ],
};

/* Draft marker shown on the page next to anything the founder has not confirmed. */
export const draftTag = 'Draft'; // [draft]
