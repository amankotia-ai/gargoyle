/* Copy for /solutions. Sources: the current src/pages/Solutions.tsx, public/llm.txt and the Product and ICP
   nodes of the Context Engine. Every line here is a draft for the founder until approved. */

export type Spec = [label: string, value: string];

export const meta = {
  title: 'HomeKit Solutions: Lighting, Shades, Climate, Locks and Cameras | Gargoyle',
  description:
    'Apple HomeKit solutions for every room: smart lighting, security cameras, door locks, climate control, and whole-home automation. Designed and installed by Gargoyle in India.',
};

export const head = {
  title: 'Five systems, one Apple Home.',
  lead: 'We install lighting, shades, climate, access and cameras on Apple Home only.',
  leadProof: 'All in the Home app, with no third-party cloud.',
};

/* SystemCards: the product codes in the top row are the devices the spec rows describe. */
export const systems: { key: string; n: string; codes: string; name: string; specs: Spec[] }[] = [
  {
    key: 'lighting', n: '01', codes: 'T1 · Z1 Pro', name: 'Lighting',
    specs: [['Bulbs', '2200 to 6500 K'], ['Switches', 'With or without neutral'], ['Runs on', 'Time, sun, motion']],
  },
  {
    key: 'shades', n: '02', codes: 'Curtain E1', name: 'Shades',
    specs: [['Fits', 'Rods and tracks'], ['Power', 'Battery or wired'], ['Runs on', 'Schedule, sensor']],
  },
  {
    key: 'climate', n: '03', codes: 'Sensors · relays', name: 'Climate',
    specs: [['Senses', 'Heat, humidity'], ['Controls', 'AC and fans'], ['Runs on', 'Room by room']],
  },
  {
    key: 'access', n: '04', codes: 'Lock U100', name: 'Access',
    specs: [['Opens with', 'Home Key, code'], ['Locks', 'Automatically'], ['Doorbell', 'G4, with video']],
  },
  {
    key: 'cameras', n: '05', codes: 'G3 · G4', name: 'Cameras',
    specs: [['Video', 'HomeKit Secure Video'], ['Stored in', 'Your iCloud plan'], ['Knows', 'Faces you name']],
  },
];

/* RoomAccordion: four rooms, in the order of the house kit's camera presets (ROOM_VIEWS):
   Entrance, Living room, Bedroom suite, Garden. Each a little scene in the second person. */
export const rooms = {
  title: 'Room by room.',
  lead: 'What the house does for you through the day.',
  leadProof: 'Open a room to see it switch on.',
  sceneLabel: "The house, seen from the open room, with that room's systems switched on",
  list: [
    {
      n: '01', name: 'Entrance',
      text: 'The front door opens with your iPhone, a code or a fingerprint, and the hall light comes on with it. If it opens while you are away, your phone tells you straight away.',
      specs: [['Lock', 'U100 or A100'], ['Sensor', 'Door contact']] as Spec[],
    },
    {
      n: '02', name: 'Living room',
      text: 'One scene for the evening: the lights warm and dim, the shades close and music plays in the rooms you choose. Say it to Siri, or let the sunset start it.',
      specs: [['Lights', 'Z1 Pro switches'], ['Music', 'AirPlay 2']] as Spec[],
    },
    {
      n: '03', name: 'Bedroom suite',
      text: 'Good morning fades the lights up, turns the AC off and opens the shades. Good night turns off every light, locks the front door, lowers the blinds and sets the bedroom temperature.',
      specs: [['Shades', 'Curtain E1'], ['By the bed', 'A mini switch']] as Spec[],
    },
    {
      n: '04', name: 'Garden',
      text: 'Path lights follow sunset through the year. The cameras watch the gate and can tell you only about people, and the footage stays in your iCloud.',
      specs: [['Lights', 'T1 relay'], ['Cameras', 'HomeKit Secure Video']] as Spec[],
    },
  ],
};

export const parts = {
  title: 'And the parts you rarely see.',
  lead: 'Sensors, speakers and hubs tie the five systems together.',
  leadProof: 'We only fit devices we have tested on Apple Home.',
  list: [
    {
      n: '06', name: 'Sensors',
      text: 'They tell the house what is happening: someone walks in, a window opens, a room warms up, water reaches the floor.',
      specs: [
        ['Motion', 'Lights, alerts, presence'],
        ['Door and window', 'Alerts, AC off when open'],
        ['Temperature', 'AC and fans'],
        ['Water leak', 'Bathrooms, kitchen'],
        ['Smoke and gas', 'Alerts on your phone'],
      ] as Spec[],
    },
    {
      n: '07', name: 'Sound',
      text: 'Music in every room you choose with AirPlay 2: group rooms, set each volume and start a playlist with a scene.',
      specs: [
        ['Plays through', 'AirPlay 2'],
        ['Zones', 'In-ceiling, in-wall, outdoor'],
        ['Starts with', 'A scene or Siri'],
      ] as Spec[],
    },
    {
      n: '08', name: 'Hubs and network',
      text: 'A HomePod or Apple TV runs your automations inside the house, so lights and locks keep working when the internet does not. We tune the Wi-Fi and Thread network around it.',
      specs: [
        ['Apple hub', 'HomePod, HomePod mini, Apple TV 4K'],
        ['Aqara hub', 'M2, M3 or E1'],
        ['Radios', 'Thread, Zigbee 3.0, Matter'],
        ['Without internet', 'Automations keep running'],
      ] as Spec[],
    },
  ],
};

export const lighting = {
  title: 'Three ways to light a room.',
  lead: 'Each one works fully with Apple Home.',
  leadProof: 'Most houses use more than one, room by room.',
  ways: [
    {
      n: '01', name: 'Smart lights',
      text: 'Bulbs that change colour, warmth and brightness, with optional switches by the door. The most control for the least money.',
      specs: [
        ['Colour', 'Full spectrum'],
        ['Warmth', '2200 to 6500 K'],
        ['Fittings', 'E27 or GU10'],
        ['Best for', 'New builds, most control'],
        ['Keep in mind', 'Fewer light designs'],
        ['Cost', 'Least expensive'],
      ] as Spec[],
    },
    {
      n: '02', name: 'Smart switches',
      text: 'Choose any light fittings you like and keep a familiar switch on the wall. What you can do depends on the switch.',
      specs: [
        ['Fittings', 'Any you choose'],
        ['On the wall', 'Z1 Pro or D1'],
        ['Works with', 'Existing wiring'],
        ['Best for', 'Design freedom with control'],
        ['Keep in mind', 'Basic models do less'],
        ['Cost', 'Moderate, more with dimmers'],
      ] as Spec[],
    },
    {
      n: '03', name: 'Smart relays',
      text: 'Keep the lights and switches you have. A relay hides in the switch box and adds full control, and the old switch still works by hand.',
      specs: [
        ['Fittings', 'The ones you have'],
        ['On the wall', 'No visible change'],
        ['Works with', 'Existing switches'],
        ['Best for', 'Retrofits, keeping fittings'],
        ['Keep in mind', 'More installation work'],
        ['Cost', 'Highest for new builds'],
      ] as Spec[],
    },
  ],
  note: 'Every house is different. A consultation decides which approach, or which mix, suits your rooms, your wiring and how you like to switch a light.',
};

export const why = {
  title: 'Apple Home only, on purpose.',
  lead: 'We chose one platform and learned it properly.',
  leadProof: 'This is what that means in your house.',
  stats: [
    {
      cat: 'Privacy', n: 1, figure: '0', unit: 'third-party clouds', name: 'Your data stays yours',
      text: 'No Alexa, no Google. Camera footage goes to your own iCloud, encrypted end to end.',
    },
    {
      cat: 'Control', n: 2, figure: '1', unit: 'app', name: 'The Home app you have',
      text: 'Lights, locks, shades and cameras in the app already on your iPhone, iPad, Watch and Mac.',
    },
    {
      cat: 'Power', n: 3, figure: '230', unit: 'volts', name: 'Rated for Indian wiring',
      text: 'Every device we fit is made for 230 V, 50 Hz, and older houses without a neutral wire get switches that suit them.',
    },
    {
      cat: 'Response', n: 4, figure: '4', unit: 'hours', name: 'Help on WhatsApp',
      text: 'Active issues get a reply in under four hours, for as long as you own the system.',
    },
  ],
};

export const close = {
  title: 'Every house is different.',
  lead: 'Book a consultation and we will design a system for your space, routines and budget.',
  leadProof: 'Or see an indicative price first.',
  primary: { label: 'Book a consultation', to: '/contact' },
  secondary: { label: 'Estimate your home', to: '/pricing' },
};
