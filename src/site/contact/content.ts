/* Contact page copy and details. Email, phone and location are carried over exactly from the old
   src/pages/Contact.tsx; call hours come from public/llm.txt. Everything else is a draft for the founder. */

export const contact = {
  email: 'hello@gargoyle.in',
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  location: 'India',
  hours: '10am to 7pm IST, Monday to Saturday',
};

export const meta = {
  title: 'Contact Gargoyle: book a consultation',
  description:
    'Book a consultation with Gargoyle. We assess your home, design an Apple Home plan room by room and give you a written, itemised quote. Siliguri, North Bengal and across India.',
};

export const head = {
  h1: 'Get in touch.',
  lead: 'Pick a day for a site visit, or just send a message.',
  leadMute: 'We reply within 24 hours.',
};

export const visit = {
  heading: 'Pick a day for the site visit',
  line: 'Monday to Saturday, with a day’s notice. Beyond North Bengal, the first visit is a video call over your floor plan.',
  book: 'Book the visit',
  skip: 'No visit yet? Send a message instead',
};

export const details = {
  heading: 'Your details',
  withVisit: (day: string) => `For a site visit on ${day}.`,
  noVisit: 'A message, no visit booked yet.',
  change: 'Change day',
  pickDay: 'Pick a day instead',
  sendVisit: 'Send request',
  sendMessage: 'Send message',
};

export const fields = {
  name: { label: 'Name', placeholder: 'Your name', missing: 'Enter your name.' },
  email: {
    label: 'Email',
    placeholder: 'your.email@example.com',
    missing: 'Enter your email address.',
    invalid: 'Enter an email address like name@example.com.',
  },
  phone: { label: 'Phone (optional)', placeholder: '+91 98765 43210' },
  message: { label: 'Message', placeholder: 'Tell us about your project...', missing: 'Write a short message, even one line.' },
};

export const sent = {
  heading: 'One more step.',
  line: (email: string) =>
    `Your email app should now be open with your message to ${email}. Press send there, and we reply within 24 hours.`,
  fallback: 'If nothing opened,',
  again: 'Start again',
};

/* Shown only when /pricing hands over a booking. Plan names match src/site/pricing/copy.ts. */
export const handover = {
  heading: 'Your estimate',
  line: 'From the estimator, with GST, installation and the consultancy fee. Indicative until the site visit.',
  change: 'Change the estimate',
  oncePlan: 'Everything at once',
  phasedPlan: (rooms: number) => `In two phases, ${rooms} ${rooms === 1 ? 'room' : 'rooms'} first`,
  about: (r: string) => `About ${r}, whenever you are ready`,
  rows: {
    plan: 'Plan',
    estimate: 'Whole home',
    phaseOne: 'Phase one',
    later: 'Phase two',
    rooms: 'Rooms',
    pincode: 'Pincode',
  },
  /* the details stage: the estimate already says what the visit is for, so the message is optional */
  messageLabel: 'Message (optional)',
};

export const expect = {
  heading: 'What to expect',
  items: [
    { title: 'A reply within 24 hours', text: 'To every message, by email or phone, whichever you prefer.' },
    { title: 'A free first call', text: 'We talk through your house, your routines and what you want to switch on.' },
    { title: 'A written plan', text: 'Every room, device and automation, with an itemised quote, before any work starts.' },
    { title: 'Prices you can see', text: 'Hardware, GST, installation and the consultancy fee, line by line.' },
  ],
  pricingLink: 'See the estimator',
};
