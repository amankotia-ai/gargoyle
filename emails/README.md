# Gargoyle — Lead Nurture Drip Campaign

A 5-email sequence that moves a **warm lead** (someone who submitted the consultation form or completed the estimator but hasn't booked) to a **booked consultation**. Built by the Panorama `email-lifecycle` agent.

**Strategic job:** beat the #1 lost-deal cause — *inaction / "we'll do it later."* Every email reduces a different reason to defer (uncertainty about process, privacy doubt, lack of proof, "I'll do it someday").

## The sequence

| # | File | Send timing | Subject | Preheader | Job |
|---|---|---|---|---|---|
| 1 | `01-welcome.html` | Immediately on signup | Your consultation request — what happens next | A calm, considered start | Reassure; set the premium frame & expectations |
| 2 | `02-how-it-comes-together.html` | Day 2 | How a Gargoyle home comes together | Four calm steps from first conversation to living in it | De-risk the process (Consult→Design→Install→Empower) |
| 3 | `03-why-apple-home.html` | Day 5 | Why we build only for Apple Home | End-to-end encrypted. Local. Yours. | Differentiate; justify the premium on privacy, not price |
| 4 | `04-a-home-reimagined.html` | Day 9 | A home that quietly looks after itself | One family's morning, evening, and peace of mind | Desire + social proof (drop in a real testimonial/photos) |
| 5 | `05-the-best-time.html` | Day 14 | The best time to wire a smart home | Waiting rarely makes it easier — or cheaper | Beat deferral: cost-of-waiting + phasing + final ask |

**Exit condition:** as soon as the lead books a consultation, remove them from this drip (move to a booking-confirmation / pre-consult flow). Don't keep nurturing a converted lead.

## Trigger & cohort logic
- **Enter:** contact-form submit OR estimator completion, with no consultation booked.
- **Best fit:** affluent North Bengal homeowners (premium, privacy-led, referral-warm).
- **Suppress:** anyone who has already booked, replied, or is an active project.

## Before you send — replace these placeholders
- `{{unsubscribe_url}}` — your ESP's unsubscribe merge tag (legally required).
- **Phone** — the site shows `+91 98765 43210`, which looks like a placeholder. Put the real number in the footer.
- **Domain** — links point to `https://gargoyle.in/...`; confirm that's correct.
- **Email 4** — swap the render image for a **real project photo** and the placeholder quote for a **real client testimonial** (with consent). This is the most persuasive email; real proof matters most here.
- Optional: add a `{{first_name}}` greeting if your ESP supports it (kept clean/nameless by default for a premium feel).

## Design notes
- Brand system: cream `#F1EEE6` / `#E6E1D6`, charcoal `#2A2D30`, black accent panel. Georgia (serif italic accents) + Helvetica/Arial/Inter stack — Anton/Playfair aren't email-safe, so robust fallbacks are used.
- Email-client-safe: table layout, inline styles, 600px max width, hidden preheader, mobile media queries, MSO/Outlook hints, bulletproof-ish CTA buttons. Test in Litmus/Email on Acid before launch.
- Voice check: avoids "cheap/deal/hack/hype"; uses "considered, tailored, complimentary, quietly, privacy-first, lifelong support" — consistent with the Brand Voice in the Context Graph.

## Suggested A/B tests (log results to the Experiments DB)
- **Subject 1:** "Your consultation request — what happens next" vs "Welcome to a quieter kind of home."
- **Email 5 framing:** loss/urgency ("cost of waiting") vs phasing ("start with one room") as the lead message.
- **CTA label:** "Book my consultation" vs "Design mine."

## Metrics to watch
Open rate (subject), click rate (CTA), and the one that matters: **consultation-booking rate per cohort**. Target the bottleneck, not vanity opens.
