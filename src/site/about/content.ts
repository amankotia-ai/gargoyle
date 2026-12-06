/* About page copy. Every line here is a draft for the founder, built from public/llm.txt,
   the old src/pages/About.tsx and the Context Engine (Product, ICP). Facts only: no counts,
   no client names, no durations the founder has not confirmed. */

export const meta = {
  title: 'About Gargoyle: Apple Home specialists from Siliguri',
  description:
    'Gargoyle designs, installs and looks after Apple Home systems from Siliguri, for houses in North Bengal and Sikkim and homes across India. Apple Home only, with no third-party cloud.',
};

export const head = {
  h1: 'Apple Home, from Siliguri.',
  lead: 'We design, install and look after Apple Home systems for houses in North Bengal and Sikkim, and for homes across India.',
  leadMute: 'Apple Home only: no Alexa, no Google, no third-party cloud.',
};

export const story = {
  h2: 'One platform, done properly.',
  lead: 'Most installers mix ecosystems and pick devices by margin.',
  leadMute: 'We work only within Apple Home, and only fit devices we have tested ourselves.',
  points: [
    {
      title: 'Built for Indian houses',
      text: 'Every device we fit is rated for Indian supply, 230 V at 50 Hz, never one made for 110 V markets. We plan for no-neutral wiring, common in older houses.',
    },
    {
      title: 'Private by design',
      text: 'Commands and camera footage stay on your devices and in your iCloud. HomeKit Secure Video never leaves your account.',
    },
    {
      title: 'Works when the internet drops',
      text: 'Automations run on the hubs in your house, not on a vendor’s server. Lights, locks and climate keep working offline.',
    },
  ],
};

export const area = {
  h2: 'Home is North Bengal.',
  lead: 'Siliguri is where we started and where we are quickest.',
  leadMute: 'We also travel for larger installs across India.',
  rows: [
    {
      k: '01',
      title: 'Siliguri and North Bengal',
      text: 'On-site consultations, same-week installations and follow-up in person, across Darjeeling, Jalpaiguri and the Gangtok belt.',
    },
    {
      k: '02',
      title: 'Across India',
      text: 'Design happens remotely. We travel to install, usually for a 2BHK or larger, on dates set in advance. Support stays remote.',
    },
    {
      k: '03',
      title: 'Where we cannot travel',
      text: 'We design the system, ship the hardware and guide your electrician through the installation on a video call.',
    },
  ],
};

export const proof = {
  h2: 'Looked after for life.',
  lead: 'Before we leave, everyone in the house learns the Home app and Siri.',
  leadMute: 'Then a WhatsApp group stays open for help, changes and new devices.',
  /* The four numbers come from Gargoyle's own service terms (public/llm.txt), as in the design system's StatGrid. */
  stats: [
    { cat: 'Response', fig: '4', unit: 'hours', title: 'Help on WhatsApp', text: 'Active issues get a reply in under four hours, for as long as you own the system.' },
    { cat: 'Privacy', fig: '0', unit: 'third-party clouds', title: 'Apple Home only', text: 'No Alexa, no Google. Everything runs on Apple’s end-to-end encrypted framework.' },
    { cat: 'Control', fig: '1', unit: 'app', title: 'The Home app you have', text: 'Lights, locks, shades and cameras in the app already on your iPhone, Watch and Mac.' },
    { cat: 'Support', fig: '24/7', unit: '', title: 'Updates and expansion', text: 'Firmware guidance, new devices and automation changes, long after the installers leave.' },
  ],
};

export const process = {
  heading: ['How it', 'works'],
  steps: [
    { name: 'Site visit', line: 'We walk the house with you and note every room.' },
    { name: 'Design and quote', line: 'A written plan of every room and an itemised quote, before any work starts.' },
    { name: 'Installation', line: 'Fitted and tested room by room, then shown to everyone at home.' },
    { name: 'Looked after', line: 'Help on WhatsApp for as long as you own it.' },
  ],
  startHeading: 'Where to start',
  startLine: 'On this site it takes three short steps, and the price is on screen before you speak to anyone.',
  flow: ['Estimate', 'Choose a plan', 'Book a visit'],
};

export const projects = {
  h2: 'Built, then lived in.',
  lead: 'Real installs, shown with the owners’ permission.',
  leadMute: 'The three below are samples for now.',
  /* SAMPLE CARDS: placeholders until the founder supplies real installs. Do not ship as projects. */
  cards: [
    { n: '01', name: 'Hill house', model: 'villa', ratio: '1 / 1', cols: '1 / 6' },
    { n: '02', name: 'Tea estate bungalow', model: 'bungalow', ratio: '3 / 4', cols: '6 / 10' },
    { n: '03', name: 'Town apartment', model: 'apartment', ratio: '4 / 5', cols: '10 / 13' },
  ],
  note: 'Sample projects. Replace with real installs, with the owners’ permission, before launch.',
};
