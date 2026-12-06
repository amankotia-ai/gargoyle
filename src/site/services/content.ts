/* Copy for /services. Sources: the current src/pages/Services.tsx, public/llm.txt and the Product and ICP
   nodes of the Context Engine. Every line here is a draft for the founder until approved. */

export type Spec = [label: string, value: string];

export const meta = {
  title: 'Smart Home Services: Site Visit, Design, Installation and Support | Gargoyle',
  description:
    "Gargoyle's Apple Home services: a site visit, a written design and quote, professional installation, and support for the life of your system. Based in Siliguri, installing across India.",
};

export const head = {
  title: 'Designed, fitted and looked after.',
  lead: 'We visit your house, design every room, install the system and look after it.',
  leadProof: 'Apple Home only, from Siliguri to the rest of India.',
};

export type Stage = { id: string; n: string; name: string; text: string; specs: Spec[] };

export const stages: Stage[] = [
  {
    id: 'visit',
    n: '01',
    name: 'Site visit',
    text: 'We walk the house with you: the floor plan, the wiring and switch boxes, the internet and the Apple devices you already use. Then we ask how the household lives, so the scope fits your routines rather than a package. Outside North Bengal this happens on a video call, over your floor plan.',
    specs: [
      ['We look at', 'Rooms, wiring, switch boxes'],
      ['We ask about', 'Routines, who lives there'],
      ['Outside North Bengal', 'Video call, floor plan'],
      ['You leave with', 'An honest scope'],
    ],
  },
  {
    id: 'design',
    n: '02',
    name: 'Design and quote',
    text: 'A written design for every room: each device, where the hubs go, every scene and automation, and a quote line by line, split into hardware, installation, GST and consultancy. You see exactly what you are buying before any work starts.',
    specs: [
      ['Covers', 'Devices, hubs, scenes'],
      ['Quote', 'Line by line, GST shown'],
      ['Takes', '3 to 5 working days'],
      ['Changes', 'One revision round'],
      ['Design fee', 'Credited to installation'],
    ],
  },
  {
    id: 'install',
    n: '03',
    name: 'Installation',
    text: 'Our team arrives with every device set up and ready to pair. We fit switches, relays, sensors and hubs, name every room in the Home app and test each device before moving to the next room. Any wiring is done with a qualified local electrician.',
    specs: [
      ['On site', '1 to 2 days for a 2BHK or 3BHK'],
      ['Tested', 'Room by room'],
      ['Wiring', 'With a qualified electrician'],
      ['Ends with', 'A walkthrough for everyone'],
    ],
  },
  {
    id: 'support',
    n: '04',
    name: 'Looked after',
    text: 'Before we leave, we show everyone at home the Home app, Siri and the main scenes, and send a written guide to every device. After that a WhatsApp group stays open for updates, new devices and changes to your automations, for as long as you own the system.',
    specs: [
      ['Reply', 'Under 4 hours'],
      ['Reach us on', 'WhatsApp and email'],
      ['Phone', '10 am to 7 pm, Monday to Saturday'],
      ['Covers', 'Updates, additions, edits'],
      ['For', 'The life of the system'],
    ],
  },
];

export const coverage = {
  title: 'Every device, drawn first.',
  lead: 'Your design marks where each device goes and what it reaches.',
  leadProof: 'Switch one in the list to see it on the drawing.',
  caption: 'Sample design, ground floor and garden',
  label:
    'Isometric drawing of a sample design: a two-storey house on a terrace. Switching a device in the list beside it shows what it reaches: the living room window lights, the bedroom shade closes, the front door opens and lights, a camera on the front corner covers the drive, and three garden lights light the path.',
  devices: [
    { k: 'lights', n: '01', name: 'Living room lights', code: 'Z1 Pro', on: true },
    { k: 'shades', n: '02', name: 'Bedroom shades', code: 'E1', on: false },
    { k: 'door', n: '03', name: 'Front door', code: 'U100', on: false },
    { k: 'cams', n: '04', name: 'Camera', code: 'G3', on: true },
    { k: 'garden', n: '05', name: 'Garden lights', code: 'T1', on: false },
  ],
};

export const quote = {
  title: 'What a quote is made of.',
  share: '72%',
  lead: 'of every installed price is the hardware itself.',
  leadProof: 'Installation and GST make up the rest.',
  label: 'One hundred slats: 72 hardware, 15 installation, 13 GST.',
  legend: ['Hardware · 72%', 'Installation · 15%', 'GST · 13%'],
  metrics: [
    ['Hardware, every device listed', 'Apple and Aqara'],
    ['Installation, with travel and training', '20% of hardware'],
    ['GST', '18% on hardware'],
  ] as Spec[],
  note: 'A one-time consultancy fee is added by pincode, below. Every estimate is indicative until we have seen the house.',
};

export type Area = { n: string; name: string; text: string; specs: Spec[] };

export const areas = {
  title: 'From the hills, across India.',
  lead: 'We are based in Siliguri and install from the Darjeeling hills to the metros.',
  leadProof: 'The consultancy fee follows your pincode.',
  list: [
    {
      n: '01',
      name: 'Siliguri and Darjeeling',
      text: 'Our home ground. Site visits in person, installation within the week and follow-ups at your door.',
      specs: [
        ['Pincodes', '734xxx'],
        ['Site visit', 'In person'],
        ['Consultancy', '₹20,000'],
      ],
    },
    {
      n: '02',
      name: 'North Bengal and Sikkim',
      text: 'Jalpaiguri, Cooch Behar, Gangtok and the towns around them, within about 200 km of Siliguri.',
      specs: [
        ['Pincodes', '735 to 737xxx'],
        ['Site visit', 'In person'],
        ['Consultancy', '₹30,000'],
      ],
    },
    {
      n: '03',
      name: 'Rest of India',
      text: 'Design happens remotely, then we travel to install, usually for a 2BHK or larger. Most of this work is in the metros.',
      specs: [
        ['Pincodes', 'All others'],
        ['Site visit', 'Video call, floor plan'],
        ['Consultancy', '₹50,000'],
      ],
    },
    {
      n: '04',
      name: 'Remote assist',
      text: 'Where travel does not make sense, we design the system, ship the hardware and guide your electrician through the install on video.',
      specs: [
        ['Design', 'By us'],
        ['Hardware', 'Shipped to you'],
        ['Installed by', 'Your electrician'],
      ],
    },
  ] as Area[],
};

export const close = {
  title: 'See the price before the visit.',
  lead: 'The estimator lists every device room by room, with installation and GST, for your pincode.',
  leadProof: 'Indicative until we have seen the house.',
  primary: { label: 'Estimate your home', to: '/pricing' },
  secondary: { label: 'Book a consultation', to: '/contact' },
};
