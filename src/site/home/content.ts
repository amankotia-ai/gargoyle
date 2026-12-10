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
  button: 'Estimate your home', // the estimate chapter's button, offered at the top as well
  scroll: 'or scroll through a day in the house', // DRAFT (new): says what scrolling does, and leads into the story
};

export const systems = {
  h2: 'Five things, one Apple Home.', // DRAFT (v4): the buyer's words, not ours
  lead: 'Everything we fit shows up in the Home app already on your iPhone.', // DRAFT (v4)
  leadQuiet: 'No Alexa, no Google, no extra app.', // DRAFT (v4, from the privacy figure below)
  // The five, in the words a buyer uses for them (the hero lists the same five). `id` is the anchor on /solutions,
  // which keeps the full names and the detail. Titles: DRAFT (v4).
  cards: [
    { id: 'lighting', n: '01', title: 'Lights' },
    { id: 'shades', n: '02', title: 'Curtains' },
    { id: 'climate', n: '03', title: 'AC and fans' },
    { id: 'access', n: '04', title: 'Door lock' },
    { id: 'cameras', n: '05', title: 'Cameras' },
  ],
};

export const rooms = {
  h2: 'What the house does, room by room.', // DRAFT (new)
  // One moment per room, in the order of a day: arriving, the evening, the garden at sunset, bedtime. The house on
  // the page lives the same day as you scroll: late sun at the door turning to dusk as you come home, dusk in the
  // living room, the last light over the garden, night upstairs. The light says what time it is, so the words do not.
  // Stories: DRAFT (v4, one plain line each).
  // `devices`: what the camera moves in close on, in order, while the chapter is read. Each is named by what it is,
  // not by its model: `type` is the label pinned to it in the scene and the row beside it; `does` is the one line on
  // what it does for you. `k` is the scene's anchor for it (ANCHORS in scene/house-scene.js), `also` a second label
  // in the same close-up. Types and lines: DRAFT (new).
  // `tap`: what the visitor can work there, [the scene's device, the switch's name for a screen reader]. The switch
  // shows beside the device in view; touching the thing itself on the house does the same. Names: DRAFT (v5).
  items: [
    { n: '01', shot: 'entrance', name: 'Entrance', story: 'Tap your iPhone on the lock and the door opens. After dark, the porch light comes on with it.',
      devices: [
        { k: 'cam2', type: 'Security camera', does: 'Watches the porch and records to your iCloud.' },
        { k: 'bell', type: 'Video doorbell', does: 'See and talk to whoever is at the door, from anywhere.' },
        { k: 'lock', type: 'Smart lock', does: 'Opens to a tap of your iPhone, a code or your fingerprint. Locks itself.', tap: ['arrive', 'Front door'] },
      ] },
    { n: '02', shot: 'living', name: 'Living room', story: 'Say “Good evening” and the lights turn warm and low. The AC settles at 24°.',
      devices: [
        { k: 'strip', type: 'Smart lights', does: 'Warm and dim in the evening, bright by day, on their own.', tap: ['lights', 'Living room lights'] },
        { k: 'switch', type: 'Smart switch', does: 'Works like any switch, and from your iPhone too.', tap: ['lights', 'Living room lights'] },
        { k: 'ac', type: 'AC control', does: 'A sensor on the wall reads the room, and the AC follows it.', also: ['t1', 'Temperature sensor'], tap: ['climate', 'AC'] },
        { k: 'fp2', type: 'Room sensor', does: 'Knows someone is in the room, even sitting still.' },
      ] },
    { n: '03', shot: 'garden', name: 'Garden', story: 'The path lights come on at sunset. The cameras only tell you about people.',
      devices: [
        { k: 'path', type: 'Path lights', does: 'On at sunset, off at sunrise, all year.', tap: ['garden', 'Path lights'] },
        { k: 'cams', type: 'Security camera', does: 'Watches the garden and only tells you about people.' },
      ] },
    { n: '04', shot: 'bedroom', name: 'Bedroom', story: 'The curtains open slowly with your alarm. At night, one switch by the bed turns off the house and locks the door.',
      devices: [
        { k: 'bsw', type: 'Bedside switch', does: 'One press turns off every light and locks the door.', tap: ['bed', 'Bedside lamp'] },
        { k: 'e1', type: 'Curtain motor', does: 'Clips onto the rod you have. Opens with your alarm, closes at dusk.', tap: ['shades', 'Curtains'] },
      ] },
  ] as Room[],
};
export interface Room {
  n: string; shot: string; name: string; story: string;
  devices: Array<{ k: string; type: string; does: string; also?: [string, string]; tap?: [string, string] }>;
}

/* Good night: the day's last chapter. The whole house in the frame, as it was at noon, and it goes to bed as the
   chapter is read. The scenes can also be run by name. Every line is a claim Gargoyle already makes in
   public/llm.txt (the "Good Night" scene and the away mode under Automation Examples) or on this page (the living
   room's "Good evening"). Copy: DRAFT (v5). */
export const night = {
  h2: 'Good night',
  lead: 'One press by the bed and the whole house follows.',
  scenesLabel: 'Run a scene',
  // `says`: what the house has done once the scene has run
  scenes: [
    { id: 'evening', name: 'Good evening', says: 'Lights warm and low. The AC at 24°.' },
    { id: 'night', name: 'Good night', says: 'Lights off, door locked, cameras on.' },
    { id: 'away', name: 'Away', says: 'Sensors armed. If anything moves, your iPhone gets an alert.' },
  ],
  // Notes pinned to the house as each thing happens. `k`: the scene's anchor; `at`: how far through Good night
  // (0 to 1) it shows; `quiet`: something turned off or shut, so its dot is not lit; `sc: 'away'`: only once the
  // camera has seen someone (it comes first, so where two would overlap it is the one that shows).
  marks: [
    { k: 'visitor', label: 'Alert on your iPhone', sc: 'away' },
    { k: 'nLights', label: 'Lights off', at: 0.4, quiet: true },
    { k: 'nDoor', label: 'Door locked', at: 0.62, quiet: true },
    { k: 'nCams', label: 'Cameras on', at: 0.78 },
    { k: 'nPath', label: 'Path lights stay on', at: 0.94 },
  ] as Array<{ k: string; label: string; at?: number; quiet?: boolean; sc?: string }>,
};

/* The rooms named on the cutaway plan in the estimate chapter. DRAFT (new). */
export const planMarks = [['rLiving', 'Living room'], ['rDining', 'Dining'], ['rKitchen', 'Kitchen'], ['rHall', 'Entrance hall']];

export const estimate = {
  h2: 'Price your house before anyone visits.', // DRAFT (new)
  lead: 'Pick your rooms and what each one should do, and watch the price add up.', // DRAFT (v4)
  leadQuiet: 'It stays an estimate until we have seen the house.', // DRAFT (v4)
  // What an estimate includes: facts from public/llm.txt and the Product node of the Context Graph.
  includes: [
    ['Devices', 'Apple and Aqara, at their listed prices'], // DRAFT (v4)
    ['Fitting', '20% of the device cost'], // DRAFT (v4)
    ['GST', '18%, shown on every line'],
    ['Site visit', 'A fee set by your pincode'],
  ],
  includesTitle: 'What the price covers', // DRAFT (v4)
  button: 'Estimate your home', // DRAFT (design system)
};

export const process = {
  title: 'How it works', // DRAFT (design system)
  // Steps and lines: DRAFT (design system), matching the four stages in public/llm.txt.
  steps: [
    ['Site visit', 'We walk the house with you and note every room.'],
    ['Design and quote', 'A plan of each room and a written quote.'],
    ['Fitting', 'Wired, set up and tested room by room.'], // DRAFT (v4)
    ['Looked after', 'Help on WhatsApp for as long as you own it.'],
  ],
};

export const proof = {
  h2: 'Looked after, long after we leave.', // DRAFT (v4)
  // Each number is a claim Gargoyle already makes in public/llm.txt, said in plain words. Copy: DRAFT (v4).
  stats: [
    { value: '4', unit: 'hours', h: 'Help on WhatsApp', p: 'If something stops working, you get a reply in under four hours.' },
    { value: '0', unit: 'outside servers', h: 'Private by design', p: 'No Alexa, no Google. What your home knows stays with you and Apple.' },
    { value: '1', unit: 'app', h: 'The one you have', p: 'Lights, locks, curtains and cameras in the Home app on your iPhone.' },
    { value: '230', unit: 'volts', h: 'Made for Indian homes', p: 'Every device suits Indian power and the wiring already in your walls.' },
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
