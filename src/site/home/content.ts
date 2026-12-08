/* Every line of copy on the home page, in one place for the founder's review.
   Sources: the design system's component drafts (design-system/components/*), the old home page
   (src/pages/Home.tsx), public/llm.txt and the Context Graph. Devices are named by type, never by model, on the home page.
   Lines marked DRAFT are new or rewritten and need the founder's approval before launch. */

export const meta = {
  // Carried over from the old home page (the em dash replaced by a colon).
  title: 'Gargoyle: Apple HomeKit Automation in India',
  description:
    'Gargoyle builds Apple HomeKit smart homes in India. Consultation, design, installation, and lifelong support for lighting, climate, security, and more.',
};

export const hero = {
  // DRAFT (v3): names the category the buyer is searching for, home automation, without naming a device.
  h1: 'Home automation, done properly.', // DRAFT (v3)
  lead: 'Lights, AC, curtains, locks and cameras that run themselves.', // DRAFT (v3): the five systems, working on their own
  leadQuiet: 'We design it, fit it and look after it.', // DRAFT (v3): one team from first visit to support
};

export const systems = {
  h2: 'Five systems, one Apple Home.', // DRAFT (design system)
  lead: 'What we install, and nothing that needs another app.', // DRAFT (new)
  leadQuiet: 'No Alexa, no Google, no third-party cloud.', // DRAFT (new, from the privacy stat below)
  // Titles are the systems; spec rows: DRAFT (design system), checked against the catalogue and public/llm.txt.
  // codes: what each system is made of, by type (no model names on the home page). DRAFT.
  cards: [
    { id: 'lighting', n: '01', codes: 'Bulbs · switches', title: 'Lighting', spec: [['Bulbs', 'Tunable white'], ['Switches', '1 to 4 gang'], ['Runs on', 'Time, sun, motion']] },
    { id: 'shades', n: '02', codes: 'Curtain motors', title: 'Shades', spec: [['Fits', 'Rods and rails'], ['Wiring', 'None'], ['Runs on', 'Schedule, sensor']] },
    { id: 'climate', n: '03', codes: 'Sensors · relays', title: 'Climate', spec: [['Senses', 'Heat, humidity'], ['Controls', 'AC and fans'], ['Runs on', 'Room by room']] },
    { id: 'access', n: '04', codes: 'Lock · doorbell', title: 'Access', spec: [['Opens with', 'Home Key, code'], ['Locks', 'Automatically'], ['Doorbell', 'With video']] },
    { id: 'cameras', n: '05', codes: 'Outdoor cameras', title: 'Cameras', spec: [['Video', 'HomeKit Secure Video'], ['Stored in', 'Your iCloud plan'], ['Knows', 'People, cars, pets']] },
  ],
};

export const rooms = {
  h2: 'What the house does, room by room.', // DRAFT (new)
  // One moment per room, in the order of a day: arriving, the evening, bedtime, the garden after dark. The house on
  // the page lives the same day as you scroll: late sun at the door, dusk in the living room, night upstairs.
  // Stories: DRAFT (rewritten shorter). `when`: DRAFT (new, the moment of the day).
  // `devices`: what the camera moves in close on, in order, while the chapter is read. Each is named by what it is,
  // not by its model: `type` is the label pinned to it in the scene and the row beside it; `does` is the one line on
  // what it does for you. `k` is the scene's anchor for it (ANCHORS in scene/house-scene.js), `also` a second label
  // in the same close-up. Types and lines: DRAFT (new).
  items: [
    { n: '01', shot: 'entrance', when: 'Arriving home', name: 'Entrance', story: 'Tap your iPhone on the lock and the door opens. After dark, the porch light comes on with it.',
      devices: [
        { k: 'cam2', type: 'Security camera', does: 'Watches the porch and records to your iCloud.' },
        { k: 'bell', type: 'Video doorbell', does: 'See and talk to whoever is at the door, from anywhere.' },
        { k: 'lock', type: 'Smart lock', does: 'Opens to a tap of your iPhone, a code or your fingerprint. Locks itself.' },
      ] },
    { n: '02', shot: 'living', when: 'The evening', name: 'Living room', story: 'Say “Good evening” and every light in the room warms to 2700 K. The AC settles at 24°.',
      devices: [
        { k: 'strip', type: 'Smart lights', does: 'Warm and dim in the evening, bright by day, on their own.' },
        { k: 'switch', type: 'Smart switch', does: 'Works like any switch, and from your iPhone too.' },
        { k: 'ac', type: 'AC control', does: 'A sensor on the wall reads the room, and the AC follows it.', also: ['t1', 'Temperature sensor'] },
        { k: 'fp2', type: 'Presence sensor', does: 'Knows someone is in the room, even sitting still.' },
      ] },
    { n: '03', shot: 'bedroom', when: 'Bedtime', name: 'Bedroom', story: 'The shades open slowly with your alarm. At night, one switch by the bed turns off the house and locks the door.',
      devices: [
        { k: 'bsw', type: 'Bedside switch', does: 'One press turns off every light and locks the door.' },
        { k: 'e1', type: 'Curtain motor', does: 'Clips onto the rod you have. Opens with your alarm, closes at dusk.' },
      ] },
    { n: '04', shot: 'garden', when: 'After dark', name: 'Garden', story: 'Path lights follow the sun all year. The cameras watch the gate and only tell you about people.',
      devices: [
        { k: 'path', type: 'Path lights', does: 'On at sunset, off at sunrise, all year.' },
        { k: 'cams', type: 'Security camera', does: 'Watches the garden and only tells you about people.' },
      ] },
  ],
};

/* The rooms named on the cutaway plan in the estimate chapter. DRAFT (new). */
export const planMarks = [['rLiving', 'Living room'], ['rDining', 'Dining'], ['rKitchen', 'Kitchen'], ['rHall', 'Entrance hall']];

export const estimate = {
  h2: 'Price your house before anyone visits.', // DRAFT (new)
  lead: 'Pick your rooms and what each one should do. The estimator builds the device list and the total as you go.', // DRAFT (new)
  leadQuiet: 'Every figure is indicative until a site visit.', // DRAFT (new)
  // What an estimate includes: facts from public/llm.txt and the Product node of the Context Graph.
  includes: [
    ['Hardware', 'Apple and Aqara, at catalogue prices'],
    ['Installation', '20% of hardware'],
    ['GST', '18%, shown on every line'],
    ['Site visit', 'A fee set by your pincode'],
  ],
  includesTitle: 'Every estimate shows', // DRAFT (new)
  button: 'Estimate your home', // DRAFT (design system)
};

export const process = {
  title: 'How it works', // DRAFT (design system)
  // Steps and lines: DRAFT (design system), matching the four stages in public/llm.txt.
  steps: [
    ['Site visit', 'We walk the house with you and note every room.'],
    ['Design and quote', 'A plan of each room and a written quote.'],
    ['Installation', 'Wired, set up and tested room by room.'],
    ['Looked after', 'Help on WhatsApp for as long as you own it.'],
  ],
};

export const proof = {
  h2: 'Looked after, long after the install.', // DRAFT (new)
  // Each number is a claim Gargoyle already makes in public/llm.txt. Copy: DRAFT (design system, the fourth is new).
  stats: [
    { cat: 'Response', n: '1', value: '4', unit: 'hours', h: 'Help on WhatsApp', p: 'Active issues get a reply in under four hours, for as long as you own the system.' },
    { cat: 'Privacy', n: '2', value: '0', unit: 'third-party clouds', h: 'Apple Home only', p: 'No Alexa, no Google. Everything runs on Apple’s end-to-end encrypted framework.' },
    { cat: 'Control', n: '3', value: '1', unit: 'app', h: 'The Home app you have', p: 'Lights, locks, shades and cameras in the app already on your iPhone, Watch and Mac.' },
    { cat: 'Power', n: '4', value: '230', unit: 'volts', h: 'Rated for Indian power', p: 'Every device we fit is rated for 230 V and chosen for the wiring in your walls, including boxes with no neutral.' },
  ],
};

export const journal = {
  h2: 'Honest answers.', // carried over from the old home page ("HONEST ANSWERS"), now sentence case
  lead: 'What a smart home costs, how private it is, and what happens when the power goes.', // DRAFT (new)
  all: 'All articles', // carried over
  // Titles, descriptions and tags carried over from the old home page.
  posts: [
    { slug: 'what-a-smart-home-costs-in-india', tag: 'Pricing', title: 'What does a smart home actually cost in India?', description: 'An honest breakdown: the four parts of the price, what moves the number, and how to get a real figure for your home.' },
    { slug: 'apple-homekit-vs-alexa-google-home-privacy', tag: 'Privacy', title: 'Apple HomeKit vs Alexa and Google Home: which smart home stays private?', description: 'How the three big platforms differ on privacy and reliability, and why we build only for Apple Home.' },
    { slug: 'smart-home-power-cuts-weak-wifi-india', tag: 'Reliability', title: 'Will my smart home survive a power cut or weak Wi-Fi?', description: 'Smart homes in India face real infrastructure challenges. Here is how an Apple HomeKit home handles both.' },
  ],
};
