import{j as d,L as C}from"./index-CltU6rqN.js";const Y=`# Gargoyle — Blog content

Decision-stage drafts produced by the Panorama \`content-blog\` agent. Each targets a real pre-purchase question that drives **deferral** (the #1 lost-deal cause), in the brand voice (premium, privacy-first; no hype/"cheap/deal" — voice-QA'd), with internal links to the estimator and consultation.

## Drafts (ready for review)

| File | Target query | Buyer question it answers | Internal links |
|---|---|---|---|
| \`what-a-smart-home-costs-in-india.md\` | "smart home cost india" | *How much will this cost?* (price/transparency) | /pricing, /contact |
| \`apple-homekit-vs-alexa-google-home-privacy.md\` | "apple homekit vs alexa / google home" | *Which platform — and is it private?* (ecosystem/privacy) | /solutions, /contact |
| \`smart-home-new-build-vs-retrofit.md\` | "smart home new construction / retrofit" | *Should I do it now or later?* (timing — beats deferral) | /pricing, /contact |
| \`smart-home-power-cuts-weak-wifi-india.md\` | "smart home power cut india" / "homekit offline" | *Will it still work when the power goes?* (reliability — beats deferral) | /pricing, /contact |
| \`best-smart-locks-apple-home-india.md\` | "smart lock india homekit" / "aqara smart lock india" | *Which lock — and why HomeKit?* (product decision, security category) | /pricing, /solutions, /contact |

Together the first four cover the **decision quartet** — price, privacy, timing, reliability — and the fifth goes product-deep on the security category.

## ⚠️ Before publishing
- **Confirm the facts flagged in each file's frontmatter** — indicative pricing figures, and the Apple/Alexa/Google platform details (ecosystems change; competitor claims are kept architectural and fair, but re-verify).
- **Publishing depends on the per-route-meta + prerender fix** (see the SEO task) — a client-rendered SPA can't rank a blog without it. Until that lands, these are still useful *by hand*: share with referred leads, drop into the nurture drip, post to Instagram.

## Next candidates (calendar)
1. ~~"Best smart locks for Apple Home in India"~~ — **drafted** (see \`best-smart-locks-apple-home-india.md\`).
2. "How HomeKit Secure Video actually keeps your cameras private" — deepens the privacy pillar.
3. "Smart lighting scenes worth setting up in an Indian home" — engagement / inspiration.
4. ~~"Will my smart home survive a power cut or weak Wi-Fi?"~~ — **drafted** (see \`smart-home-power-cuts-weak-wifi-india.md\`).

## Distribution
Once live: repurpose each to Instagram via \`social-distribution\`, and link them from the nurture drip (\`email-lifecycle\`) so warm leads get answers to the doubt that stalls them.
`,z=`---
title: "Apple HomeKit vs Alexa and Google Home: which smart home stays private?"
slug: apple-homekit-vs-alexa-google-home-privacy
description: "How Apple HomeKit, Amazon Alexa, and Google Home differ on privacy, reliability, and how your home is actually controlled — and why we build only for Apple Home."
keywords: ["apple homekit vs alexa", "homekit vs google home", "most private smart home", "smart home privacy india"]
author: Gargoyle
stage: decision
status: draft
internalLinks: ["/solutions", "/about", "/contact"]
# NOTE: competitor comparisons are kept to architectural, defensible facts. Re-confirm platform details before publishing, as ecosystems change.
---

When people compare smart home platforms, they usually count features — how many devices, how many skills, how many voices. That is the wrong question. The right one is quieter: **who else is in your home?**

A smart home sees an extraordinary amount. It knows when you wake, when you leave, who is at the door, what your living room looks like at 9pm. The platform you choose decides where all of that lives, and who can reach it. Here is how the three big options actually differ.

## How each one is built

**Apple HomeKit** processes your home locally. A home hub — a HomePod or Apple TV that sits quietly in your house — runs your automations on the spot. HomeKit Secure Video is end-to-end encrypted, designed so that even Apple cannot see your footage. Control is native to Siri and the Home app across the devices you already own, and the platform now supports Matter, the new industry standard, which widens what you can connect.

**Amazon Alexa** and **Google Home** are, by design, cloud-first. Much of the thinking happens on Amazon's or Google's servers rather than in your home. Both are capable, popular, and inexpensive to start with — but they belong to companies whose business is built, in part, on data and advertising. That is not an accusation; it is an architecture. Your home's signals travel further, and rest in more hands.

## Why the architecture matters in practice

- **Privacy.** With HomeKit, the sensitive work — who's home, what the camera sees — stays in your house and is encrypted end to end. That is a structural promise, not a setting you have to trust someone to honour.
- **Reliability.** Because HomeKit runs locally, your lights, locks, and scenes keep working even when your internet does not. A cloud-first home is only as dependable as its connection.
- **Simplicity.** One Home app. One assistant in Siri. No separate app for every brand, no account sprawl. For a premium home, the calm of *one* system is part of the luxury.

## The honest trade-off

HomeKit's world of compatible devices is more curated than Alexa's or Google's. We consider that a feature, not a limitation — every accessory we install is vetted to work reliably and privately — and Matter is steadily widening the choice anyway.

This is why we build only for Apple Home. Not because it is fashionable, but because it is the only one of the three that treats your home as private by default — and because, in our experience, *it simply works, exactly as Apple intended.*

If privacy and reliability matter to you as much as convenience, [see what an Apple Home can do](/solutions), or [book a consultation](/contact) and we will design one around your home.
`,R=`---
title: "Best smart locks for Apple Home in India"
slug: best-smart-locks-apple-home-india
description: "A calm guide to Aqara's HomeKit-compatible smart locks in India: what they do, how they work with Apple Home, what professional installation looks like, and which suits your door."
keywords: ["smart lock india homekit", "aqara smart lock india", "best smart lock india apple home", "homekit smart lock india", "fingerprint smart lock india"]
author: Gargoyle
stage: decision
status: draft
internalLinks: ["/pricing", "/solutions", "/contact"]
# NOTE: confirm Aqara D200i and U100 availability and pricing in India (authorised supply channel) before publishing.
# NOTE: verify finger vein recognition (FV) is available on the specific D200i SKU Gargoyle supplies, before asserting it to buyers.
# NOTE: verify cylinder profile (Euro-profile mortise) against installation manual for India-market SKU before publish.
# NOTE: soften battery life in conversation with clients if they have high-frequency households.
# NOTE: confirm U100 uses Zigbee directly to the hub (not Bluetooth-to-hub relay) on the India-market SKU before asserting WiFi-independence.
# NOTE: confirm D200i camera spec (1080p, two-way audio) and HomeKit Secure Video support against the India-market SKU datasheet before publish.
# NOTE: confirm U100 fingerprint capacity ("up to 100 prints") against the India-market SKU datasheet before publish.
# NOTE: the Yale/Schlage/Ultraloq India-supply claim is our general market read, not a sourced stat — re-check current availability before publish.
---

A smart lock is the one device people debate longest. Then wonder why they waited.

It is the entry point to everything: the first thing you touch when you come home, the last thing you check before you sleep, and the one you are most likely to forget when you leave. Done well, a HomeKit smart lock means you never think about it again. Done badly, it is a source of anxiety rather than relief.

Here is what to know before you choose one.

## What HomeKit adds to a smart lock

Any smart lock can let you use your phone instead of a key. What HomeKit adds is more useful than that:

**End-to-end encryption.** Access logs, unlock events, and automation triggers stay on your devices. They do not pass through a manufacturer's server. For Alexa and Google-connected locks, the data goes through the cloud, and the manufacturer can see when you come and go.

**Local processing.** Your HomePod or Apple TV handles lock automations even when the internet is down. An automation that unlocks the door when you arrive home works the same way whether your broadband is up or not.

**Family sharing with fine control.** Each person in your household uses their own Apple ID. You can share access precisely, including time-of-day restrictions and notifications when someone arrives.

**Siri and automation.** "Hey Siri, is the front door locked?" works from your iPhone, Apple Watch, or HomePod. You can build a single "Goodnight" scene that locks every door, turns off every light, and sets the temperature, activated by a single tap or a voice command.

**No third-party account required.** Your lock works through your Apple ID. There is no lock manufacturer portal to log into, no cloud service whose terms can change.

## Why Aqara

HomeKit-compatible smart locks are rare in India. The major Western brands (Yale, Schlage, Ultraloq) offer HomeKit variants, but supply in India is inconsistent and after-sale support is limited. Aqara is the most complete HomeKit ecosystem available here through consistent supply channels, and their locks integrate with the same hub and mesh that powers the rest of a Gargoyle system. There is no bridge hardware, no Homebridge workaround, and no separate app. For a client who already has or is planning Aqara switches, sensors, and hubs, the locks are a native extension of the same system.

Two Aqara lock models suit most Indian homes.

## Aqara U100

The U100 is a fingerprint smart lock built for standard mortise lock bodies, the most common format in Indian homes. It supports:

- Fingerprint (up to 100 prints)
- NFC card access (iPhone Wallet or physical card)
- Numeric PIN code
- Physical key override

It connects to your Aqara hub over Zigbee, which is a meaningful advantage in homes where the router is far from the main door: the lock does not depend on WiFi. Battery life is typically several months to a year, depending on how often the door is used.

HomeKit integration is native: no Homebridge, no workarounds. The lock appears directly in the Apple Home app and supports all standard HomeKit lock features.

## Aqara D200i

The D200i adds a few features for households that want more flexibility:

- Video doorbell camera built into the lock body (1080p, two-way audio)
- NFC, fingerprint, PIN, and physical key
- Finger vein recognition on supported SKUs (verify against the specific model before ordering)
- HomeKit Secure Video for the camera component

If you want a camera at your door and a smart lock, the D200i combines both in a single installation rather than two separate projects. The camera footage is handled by HomeKit Secure Video, processed on your home hub rather than on Aqara's servers.

## India-specific considerations

**Door standard.** Both Aqara locks are designed for standard mortise lock bodies common in Indian premium doors. If your door uses a different lock body (older lever handles, padlock-style mechanisms, or certain imported door brands), your installer should verify fit before ordering hardware.

**Power.** Both locks run on AA batteries. There is no wiring required, which makes installation clean regardless of your door material.

**Weather.** If your front door is exposed to monsoon rain or direct afternoon sun, your installer should assess whether additional protection (a door hood or covered porch) is warranted. Aqara locks are rated for indoor environments; a covered entrance is the recommended setup.

**Connectivity.** The locks use Zigbee rather than WiFi. They connect to your Aqara hub directly. The hub placement, and the Zigbee mesh your other Aqara devices form, matters more than WiFi signal at the door.

## Professional installation: what it involves

Installing a smart lock is more involved than mounting a wall switch. The steps are:

1. **Compatibility assessment.** Your installer checks the existing door, lock body, and mortise dimensions against the chosen lock model before anything is ordered.
2. **Lock body replacement.** In most cases, the existing mortise cylinder is replaced with a compatible one. The lock itself mounts on top.
3. **Hub pairing.** The lock is paired to your Aqara hub and added to HomeKit. Your installer confirms the Zigbee path is solid, particularly if the hub is on a different floor or the door is a long distance from the nearest device.
4. **Automation setup.** Any scenes you want: "lock at 11 pm," "unlock when I arrive," "notify me if the door is left open" are configured and tested.
5. **Handover.** Each person in the household is added to the lock with their own fingerprint and NFC pairing. Emergency codes are set and written down in a secure place.

The process typically takes one to two hours per door, depending on the door and the existing setup.

## How to approach a whole-home security system

A smart lock works best as part of a layered system: a lock on the door, sensors on the windows and secondary doors, a camera at the entrance, and a motion sensor inside. Together, they let you build automations like "if a door sensor triggers when the house is empty, notify me and turn on the nearest lights."

All of these components (Aqara door and window sensors, motion and presence sensors, the Hub M3 as the central brain) come from the same ecosystem and work together in HomeKit without any additional configuration.

Starting with one lock is a sensible beginning. Expanding from there is straightforward.

## Getting a quote

Smart lock installation is included in our consultation and installation packages. [The estimator at /pricing](/pricing) will give you a sense of what the lock and installation cost, with GST included. To explore what a layered security system looks like, [browse our solutions](/solutions). If you would prefer to start with a conversation, [book a consultation](/contact) and we will assess your doors as part of the home assessment.

Security is the one category where people are often most surprised by how much confidence a good installation returns. A lock you trust completely is one you never think about. That is exactly what a smart home should feel like.
`,$=`---
title: "HomeKit Smart Home Installation in India: What to Know Before You Automate"
slug: homekit-smart-home-installation-india
description: "A practical guide to getting Apple HomeKit professionally installed in your Indian home — covering ecosystem choices, what to expect from an integrator, costs, and common questions."
author: Gargoyle
date: 2026-06-22
tags: [HomeKit, smart home, India, installation, automation, Aqara, Apple, integrator]
status: draft
---

# HomeKit Smart Home Installation in India: What to Know Before You Automate

If you own Apple devices and have been thinking about making your home smarter, HomeKit is the natural choice. But finding a professional who actually installs HomeKit systems in India — not just sells you a gadget — is harder than it should be.

This guide covers what HomeKit installation looks like in India, what to expect from a professional integrator, and how to think about costs.

## Why HomeKit Over Alexa or Google Home?

Most smart home conversations in India start with Alexa or Google Home. They're cheaper to start with and widely available. But they come with trade-offs that matter if you care about privacy and reliability:

**Privacy.** HomeKit uses end-to-end encryption. Your automation data stays on your devices and your home hub — it's never processed on a third-party cloud server. Alexa and Google Home send voice recordings and device data to their respective clouds.

**Local processing.** HomeKit automations run on your Apple TV or HomePod, even when the internet is down. Your lights, locks, and scenes keep working during an outage. Most Alexa and Google routines need a cloud round-trip.

**No account dependency.** You don't need an Amazon or Google account to run your home. HomeKit runs on your Apple ID, which you already have.

**Native integration.** If you carry an iPhone, iPad, Mac, or Apple Watch, Siri and the Home app are already there. No extra app to install.

The trade-off is that HomeKit has a smaller device ecosystem and generally costs more than commodity smart home gear. That's where choosing the right hardware and the right integrator matters.

## What Does a HomeKit Integrator Actually Do?

A smart home integrator is not a retailer. You can buy Aqara sensors on Amazon yourself. What you can't easily do yourself:

- **System design.** Deciding which combination of hubs, sensors, switches, relays, cameras, and controllers actually works for your floor plan, your electrical setup, and your daily routines.
- **Electrical integration.** Smart switches and relays need to be wired into your switchboard. Smart relays go behind existing switches. This is electrical work that needs to be done correctly for safety and for warranty.
- **Zigbee mesh planning.** Aqara devices communicate over Zigbee. The mesh network needs to be planned so that every device has reliable connectivity — thick Indian walls and multi-storey homes can create dead zones if you just place devices randomly.
- **Scene and automation programming.** Setting up automations that actually make sense: lights that dim at sunset, doors that lock when everyone leaves, cameras that record only when nobody's home.
- **Ongoing support.** Firmware updates, troubleshooting, expanding the system when you renovate or add rooms.

## The Aqara Ecosystem: Why Most HomeKit Installers in India Use It

Aqara is a Chinese manufacturer that makes the widest range of HomeKit-compatible devices at reasonable price points. Their ecosystem includes:

- **Hub M3** — the central brain, supports Zigbee 3.0 and Matter
- **Smart switches** (Z1 Pro series) — single, double, triple, and quad-gang wall switches
- **Smart relays** — retrofit modules that go behind existing switches
- **LED bulbs** — GU10 format in both colour-temperature and full RGB
- **Presence and motion sensors** — from basic PIR to advanced mmWave (FP2)
- **Cameras** — indoor (E1) and video doorbell (G410), with HomeKit Secure Video support
- **Smart locks** — fingerprint + HomeKit (D200i, U100)
- **Curtain controllers** — motorised curtain tracks with Siri control

All of these work with HomeKit natively. No bridge hacks, no Homebridge, no workarounds.

## Three Approaches to Smart Lighting

Lighting is usually the biggest part of a smart home project. In India, there are three practical approaches:

### Smart Lights (GU10 Bulbs)
You replace your existing bulbs with smart GU10 LEDs. Each bulb is individually controllable — colour temperature, brightness, even full RGB if you want. This gives you maximum flexibility and is the least expensive per point of control, but it means using GU10 holders (which your electrician fits into false ceilings or track lights).

**Best for:** New builds, homes with false ceilings, people who want colour control.

### Smart Switches
You replace your physical wall switches with Aqara smart switches. Your existing light fixtures stay — the switch becomes the brain. You get app and Siri control plus familiar physical switch operation. The cost per room is moderate but rises if you need dimmer drivers for dimmable fixtures.

**Best for:** Homes where you want to keep your existing lights, people who prefer physical switches.

### Smart Relays
You install relay modules behind your existing switches, inside the switchboard. The switches and fixtures stay exactly as they are — the relay adds smart control invisibly. This is the most expensive approach for new builds (because you're paying for both the relay and the physical switch), but it's excellent for retrofits where you don't want to change anything visible.

**Best for:** Retrofit projects, heritage homes, rental properties.

## What Does It Cost?

Smart home costs in India depend heavily on what you automate and how many rooms you include. A realistic range for a professionally installed HomeKit system:

- **Essentials (3 rooms, lighting + security):** ₹3–4 lakh
- **Comprehensive (5 rooms, full automation):** ₹5–7 lakh
- **Premium (8+ rooms, den room, curtains, multi-zone audio):** ₹8–12 lakh+

These figures include hardware (Aqara + Apple devices), GST (18%), professional installation (typically 20% of hardware cost), and consultancy. The consultancy fee is usually distance-based — a local installer in your city will charge less than one travelling from another state.

The best way to get an accurate number is to use an interactive estimator or request a site assessment. Most reputable integrators offer free consultations.

## New Build vs. Retrofit

**New build** is the ideal time to wire for smart home — you can run the right cables, plan switch placement, and avoid any visible retrofit work. Smart lights or smart switches are the natural choice here.

**Retrofit** is absolutely doable. Smart relays are designed for exactly this — they fit behind your existing switches without any visible changes. Smart bulbs are even simpler since they just replace existing bulbs.

The key difference is cost: a retrofit with relays costs more than wiring smart switches into a new build, because you're adding automation on top of existing electrical work rather than replacing it.

## India-Specific Considerations

**Voltage.** India runs on 220-240V. All Aqara devices sold through authorised channels are rated for Indian voltage. Avoid importing US-spec devices (110V) — they won't work safely.

**Power cuts.** HomeKit automations run locally on your Apple TV or HomePod. If you have an inverter or UPS powering your hub, your automations keep running during a power cut. Zigbee devices have very low power draw and recover automatically when power returns.

**WiFi.** Your HomeKit hub (Apple TV or HomePod) needs a reliable WiFi connection, but individual Aqara devices communicate over Zigbee mesh — they don't each need WiFi. A single good router is usually sufficient. For larger homes, a mesh WiFi system helps.

**Humidity and heat.** Aqara devices are designed for indoor use. In Indian summers, ensure adequate ventilation in the switchboard where relays are installed. Cameras rated for outdoor use (like the G410 doorbell) handle Indian conditions fine.

## How to Choose an Integrator

Questions to ask any smart home installer in India:

1. **Do you work exclusively with HomeKit, or multiple platforms?** An integrator who specialises in HomeKit will understand the ecosystem's quirks, limitations, and best practices better than one who does Alexa, Google, and HomeKit.

2. **Do you handle the electrical work, or outsource it?** The electrical integration is the hardest part. You want the same team designing and installing.

3. **What happens after installation?** Firmware updates, new device additions, troubleshooting — your integrator should offer ongoing support, not just a one-time install.

4. **Can I see an itemised estimate?** Transparent pricing — with specific devices, quantities, and costs — is a sign of a reputable integrator. Avoid anyone who gives you a single lump-sum number without a breakdown.

5. **What's your service area?** Some integrators are local, some travel nationally. Travel adds to the consultancy cost but shouldn't affect the quality of the installation.

## Getting Started

The first step is always a consultation. A good integrator will assess your home — the floor plan, the electrical setup, your daily routines, and what you actually want to automate — before recommending anything.

If you're in India and want a HomeKit-exclusive smart home, [book a free consultation](https://gargoyle.in/contact) or [explore the pricing estimator](https://gargoyle.in/pricing) to get a sense of what your project might look like.

---

*Gargoyle is an Apple HomeKit-exclusive smart home integrator based in Siliguri, India, serving clients across the country. We consult, design, install, and provide lifelong support for whole-home HomeKit automation systems.*
`,V=`---
title: "Build it in, or retrofit later? The smart-home timing question"
slug: smart-home-new-build-vs-retrofit
description: "Whether you are constructing a home or upgrading one you already love, here is how timing changes what is possible, what it costs, and the smartest way to phase an Apple HomeKit smart home."
keywords: ["smart home new construction india", "retrofit home automation", "smart home renovation", "when to wire smart home"]
author: Gargoyle
stage: decision
status: draft
internalLinks: ["/solutions", "/pricing", "/contact"]
---

Most people assume a smart home is something you add *later* — once you have moved in, settled, found the time. Sometimes that is exactly right. But timing changes what is possible and what it costs, so it is worth understanding before you decide to wait.

## If you are building now

This is the moment. While the walls are open and the wiring is within reach, almost anything is possible, and the result is the cleanest it can be. You have the full range of choices — smart bulbs for maximum flexibility, or smart switches that let you keep the exact light fixtures you love — and the work disappears into the fabric of the house. Designed in alongside your architect and electrician, automation stops feeling like an add-on and starts feeling like part of the home.

If a home is going up or being renovated, the cost of including automation now is almost always lower than adding it later — because the hardest, most expensive part, the wiring, is already being done.

## If you already live there

Good news: it is rarely too late. A finished home you love does not need to be torn up to become a smart one.

- **Smart relays** tuck in behind your existing switches, so your fixtures and finishes stay exactly as they are while the home gains full automation.
- **Wireless devices** — sensors, smart locks, cameras, a HomePod or two — add real capability with no rewiring at all.

Retrofitting is a little more involved than building it in, but done with care it is seamless. Most of our finished-home projects are indistinguishable from homes that were wired smart from day one.

## You do not have to do it all at once

This is the part most people miss. A smart home is not an all-or-nothing purchase. Many of ours begin with a single room, or a single system — lighting, or security — and grow from there, on the owner's timeline. The system is designed to expand, so starting small costs you nothing in the long run.

Which means the real reason to wait is rarely a good one. "Later" usually just means *more work and more cost for the same result* — and, in the meantime, a home that asks more of you than it should.

## Where to start

If you are building or renovating in North Bengal, talk to us early — we design around local wiring and conditions, and the best decisions are the ones made before the walls close.

[See the estimator](/pricing) to get a feel for scope and cost, or [book a consultation](/contact) and we will tell you honestly what makes sense to do now, and what can wait.
`,Z=`---
title: "Will my smart home survive a power cut or weak Wi-Fi?"
slug: smart-home-power-cuts-weak-wifi-india
description: "Smart homes in India face power cuts and patchy Wi-Fi — especially in North Bengal. Here is how an Apple HomeKit home handles both, and why reliability was designed in, not bolted on."
keywords: ["smart home power cut india", "smart home without wifi", "homekit offline", "smart home reliability india", "smart home inverter ups india"]
author: Gargoyle
stage: decision
status: draft
internalLinks: ["/pricing", "/contact"]
# NOTE: technical claims about HomeKit local processing and Aqara device behaviour are current as of Jun 2026. Re-confirm before publishing.
---

In North Bengal, power cuts and patchy broadband are part of daily life. If a smart home only works when everything else does, it is not smart. Here is how a properly designed Apple HomeKit home handles both.

## When the power goes out

Your mains-powered devices lose power like everything else. But a well-planned system handles it:

**Battery-powered devices keep working.** Aqara smart locks, door sensors, and motion sensors run on batteries for months to over a year. A power cut does not affect them.

**A UPS on your hub changes the equation.** Most homes in Siliguri already run an inverter. A small UPS (even 600VA) on your home hub and router keeps the brain of the system alive through a cut. Automations keep firing, sensors keep reporting, Siri still responds.

## When the Wi-Fi drops

**HomeKit processes locally.** Your HomePod or Apple TV runs automations in your house, not on a remote server. If broadband drops, time-based automations still fire and local devices still respond. Cloud-first platforms like Alexa and Google Home stop working when the internet goes.

**Zigbee is independent of Wi-Fi.** Aqara devices talk to the hub over Zigbee mesh. As long as the hub has power, the mesh works regardless of your Wi-Fi state.

## What we design for

We plan for power and connectivity from the start: mapping which devices go on backed-up circuits, positioning Zigbee hubs for full coverage, and using hardwired switches so the physical fallback always works. Before handover, we simulate an outage to confirm the system recovers cleanly.

A smart home in North Bengal has to be *engineered* for where it lives. [Try the estimator](/pricing) to see what a system might cost, or [book a consultation](/contact) and we will design around your home and your infrastructure.
`,J=`---
title: "What does a smart home actually cost in India?"
slug: what-a-smart-home-costs-in-india
description: "An honest breakdown of what an Apple HomeKit smart home costs in India — the four parts of the price, what moves the number, and how to get a real figure for your home."
keywords: ["smart home cost india", "home automation cost india", "apple homekit price india", "smart home price siliguri"]
author: Gargoyle
stage: decision
status: draft
internalLinks: ["/pricing", "/solutions", "/contact"]
# NOTE: pricing figures below are indicative and grounded in the live estimator. Confirm current rates before publishing.
---

It is the first question almost everyone asks, and the hardest to find an honest answer to: *what does a smart home actually cost?*

The honest answer is that there is no single price — and anyone who quotes you one before seeing your home is guessing. A smart home is designed, not bought off a shelf. But "it depends" is a frustrating answer, so here is exactly what it depends on, and how to get a real figure for your home in a few minutes.

## The four parts of the price

Every Gargoyle estimate is built from four clear components. We show all of them, because transparent pricing is the only kind worth having.

1. **The hardware.** The devices themselves — switches, smart locks, sensors, cameras, HomePods, motorised curtain controllers. This is usually the largest part. A single smart switch is modest; a smart lock or a multi-room audio setup is not. Whether you choose standard or premium hardware moves this number meaningfully.
2. **GST.** Goods carry 18% GST in India. We add it openly rather than folding it into a vague total.
3. **Design and installation.** The skilled work of planning the system, running it cleanly, configuring every device, and tuning the automations. As a rule of thumb this runs around a fifth of the hardware value.
4. **Consultancy.** The design and project work that turns devices into a home that anticipates you. We charge less for homes close to us in Siliguri and a little more for projects further afield — simply a reflection of distance, stated upfront.

## What moves the number

Two homes the same size can cost very differently. The biggest factors:

- **How many rooms** you are automating.
- **Your lighting approach.** Smart bulbs offer the most flexibility for new builds; smart switches let you keep your own fixtures; smart relays preserve existing wiring and finishes for a retrofit (the most involved, but often the most elegant choice for a finished home).
- **What you add beyond lighting** — security and smart locks, cameras, Siri and whole-home audio, motorised curtains. Each is optional, and each adds to the total.
- **New build or retrofit.** Building now is almost always the cleaner, more economical moment to wire a home.

## So, a real range?

Indicatively: a single room or a single system can begin modestly. A whole-home setup with lighting, security, and voice across several rooms typically runs into a few lakh rupees and upward, depending on scope and hardware. That is a considered investment — and it should be treated like one, not a quote pulled from the air.

The most useful thing we can give you is not a number we invented, but *your* number.

## Get your figure

[Try the estimator](/pricing) — tell it your pincode and a few preferences, and it builds an itemised estimate from our actual price list, GST, installation, and consultancy included. It takes a couple of minutes and asks for nothing in return.

When you are ready for an exact, designed quote, [book a complimentary consultation](/contact). We will look at your home, your routine, and your budget, and design around all three.

A smart home is one of the few upgrades you live inside every day for years. The right question is not only *what does it cost* — but *what is it worth to never think about your lights, your locks, or your privacy again.*
`,Q=/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;function X(e){const t=e.match(Q);return t?{data:ee(t[1]),body:e.slice(t[0].length)}:{data:{},body:e}}function ee(e){const t={};for(const a of e.split(/\r?\n/)){const o=a.trim();if(!o||o.startsWith("#"))continue;const n=o.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);if(!n)continue;const[,i,r]=n;t[i]=te(r)}return t}function te(e){const t=e.trim();if(t.startsWith("[")){const a=t.lastIndexOf("]");return oe(t.slice(1,a===-1?void 0:a))}return t.startsWith('"')||t.startsWith("'")?_(t):t.replace(/\s+#.*$/,"")}function _(e){const t=e[0],a=e.lastIndexOf(t),o=a>0?e.slice(1,a):e.slice(1);return t==='"'?o.replace(/\\"/g,'"').replace(/\\\\/g,"\\"):o.replace(/''/g,"'")}function oe(e){const t=[];let a="",o=null;for(const n of e)o?(a+=n,n===o&&(o=null)):n==='"'||n==="'"?(o=n,a+=n):n===","?(t.push(a),a=""):a+=n;return t.push(a),t.map(n=>n.trim()).filter(Boolean).map(n=>n.startsWith('"')||n.startsWith("'")?_(n):n)}function f(e,t){const a=e[t];return Array.isArray(a)?a.join(", "):a||void 0}function v(e,t){const a=e[t];return a?Array.isArray(a)?a:[a]:[]}const B=/^(#{1,6})[ \t]+(.*?)[ \t]*#*[ \t]*$/,L=/^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/,I=/^ {0,3}[-*+][ \t]+(.*)$/,S=/^ {0,3}(\d{1,9})[.)][ \t]+(.*)$/,q=/^ {0,3}>[ \t]?(.*)$/;function E(e){return B.test(e)||L.test(e)||I.test(e)||S.test(e)||q.test(e)}function ne(e){const t=e.replace(/\r\n?/g,`
`).split(`
`),a=[],o=new Map;let n=0;const i=r=>{const s=se(r)||"section",c=o.get(s)??0;return o.set(s,c+1),c?`${s}-${c+1}`:s};for(;n<t.length;){const r=t[n];if(!r.trim()){n++;continue}const s=r.match(B);if(s){const m=Math.min(s[1].length,4),h=w(s[2]),y=k(h);a.push({t:"h",level:m,id:i(y),text:y,c:h}),n++;continue}if(L.test(r)){a.push({t:"hr"}),n++;continue}const c=I.test(r),p=r.match(S);if(c||p){const m=c?I:S,h=[];for(;n<t.length;){const l=t[n],H=l.match(m);if(H){h.push(c?H[1]:H[2]),n++;continue}if(!l.trim()){let u=n+1;for(;u<t.length&&!t[u].trim();)u++;if(u<t.length&&m.test(t[u])){n=u;continue}if(u<t.length&&/^( {2,}|\t)/.test(t[u])&&h.length){h[h.length-1]+=" "+t[u].trim(),n=u+1;continue}break}if(E(l))break;h[h.length-1]+=" "+l.trim(),n++}const y=h.map(l=>w(l));a.push(c?{t:"ul",items:y}:{t:"ol",start:Number(p[1]),items:y});continue}if(q.test(r)){const m=[];for(;n<t.length&&t[n].trim();){const h=t[n].match(q);m.push(h?h[1]:t[n].trim()),n++}a.push({t:"quote",c:w(m.join(" "))});continue}const g=[];for(;n<t.length&&t[n].trim()&&!(g.length&&E(t[n]));)g.push(t[n].trim()),n++;a.push({t:"p",c:w(g.join(" "))})}return a}function w(e){const t=[];let a="",o=0;const n=()=>{a&&t.push({t:"text",v:a}),a=""};for(;o<e.length;){const i=e[o];if(i==="\\"&&o+1<e.length&&/[\\`*_{}[\]()#+\-.!>]/.test(e[o+1])){a+=e[o+1],o+=2;continue}if(i==="`"){const r=e.indexOf("`",o+1);if(r>o+1){n(),t.push({t:"code",v:e.slice(o+1,r)}),o=r+1;continue}}if((i==="*"||i==="_")&&e[o+1]===i){const r=i+i,s=e.indexOf(r,o+2);if(s>o+2&&e[o+2]!==" "&&e[s-1]!==" "){n(),t.push({t:"strong",c:w(e.slice(o+2,s))}),o=s+2;continue}}if(i==="*"||i==="_"){const r=o>0?e[o-1]:" ";if(e[o+1]&&e[o+1]!==" "&&(i==="*"||!/[A-Za-z0-9]/.test(r))){const c=ae(e,o+1,i);if(c>o+1){n(),t.push({t:"em",c:w(e.slice(o+1,c))}),o=c+1;continue}}}if(i==="["){const r=ie(e,o);if(r>o&&e[r+1]==="("){const s=e.indexOf(")",r+2);if(s>r+1){const c=e.slice(r+2,s).trim().split(/\s+/)[0]??"";n(),t.push({t:"link",href:c,c:w(e.slice(o+1,r))}),o=s+1;continue}}}a+=i,o++}return n(),t}function ae(e,t,a){for(let o=t;o<e.length;o++){if(e[o]==="\\"){o++;continue}if(e[o]===a){if(e[o+1]===a){o++;continue}if(e[o-1]!==" "&&!(a==="_"&&/[A-Za-z0-9]/.test(e[o+1]??"")))return o}}return-1}function ie(e,t){let a=0;for(let o=t;o<e.length;o++){if(e[o]==="\\"){o++;continue}if(e[o]==="["&&a++,e[o]==="]"&&(a--,a===0))return o}return-1}function k(e){return e.map(t=>t.t==="text"||t.t==="code"?t.v:k(t.c)).join("")}function re(e){switch(e.t){case"h":return e.text;case"p":case"quote":return k(e.c);case"ul":case"ol":return e.items.map(k).join(" ");default:return""}}function se(e){return e.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/&/g," and ").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}const G=Object.assign({"/content/blog/README.md":Y,"/content/blog/apple-homekit-vs-alexa-google-home-privacy.md":z,"/content/blog/best-smart-locks-apple-home-india.md":R,"/content/blog/homekit-smart-home-installation-india.md":$,"/content/blog/smart-home-new-build-vs-retrofit.md":V,"/content/blog/smart-home-power-cuts-weak-wifi-india.md":Z,"/content/blog/what-a-smart-home-costs-in-india.md":J}),le={"what-a-smart-home-costs-in-india":"Pricing","apple-homekit-vs-alexa-google-home-privacy":"Privacy","smart-home-new-build-vs-retrofit":"Planning","smart-home-power-cuts-weak-wifi-india":"Reliability","homekit-smart-home-installation-india":"Installation","best-smart-locks-apple-home-india":"Security"},ce={"what-a-smart-home-costs-in-india":{published:"2026-06-22",modified:"2026-06-22"},"apple-homekit-vs-alexa-google-home-privacy":{published:"2026-06-22",modified:"2026-06-22"},"smart-home-new-build-vs-retrofit":{published:"2026-06-22",modified:"2026-06-22"},"smart-home-power-cuts-weak-wifi-india":{published:"2026-06-22",modified:"2026-06-24"},"homekit-smart-home-installation-india":{published:"2026-06-22",modified:"2026-06-22"},"best-smart-locks-apple-home-india":{published:"2026-07-01",modified:"2026-07-01"}},he={"what-a-smart-home-costs-in-india":["homekit-smart-home-installation-india","smart-home-new-build-vs-retrofit"],"apple-homekit-vs-alexa-google-home-privacy":["what-a-smart-home-costs-in-india","homekit-smart-home-installation-india"],"smart-home-new-build-vs-retrofit":["what-a-smart-home-costs-in-india","smart-home-power-cuts-weak-wifi-india"],"smart-home-power-cuts-weak-wifi-india":["smart-home-new-build-vs-retrofit","homekit-smart-home-installation-india"],"homekit-smart-home-installation-india":["what-a-smart-home-costs-in-india","smart-home-new-build-vs-retrofit"],"best-smart-locks-apple-home-india":["apple-homekit-vs-alexa-google-home-privacy","smart-home-power-cuts-weak-wifi-india"]},N=["what-a-smart-home-costs-in-india","apple-homekit-vs-alexa-google-home-privacy","smart-home-new-build-vs-retrofit","smart-home-power-cuts-weak-wifi-india","homekit-smart-home-installation-india","best-smart-locks-apple-home-india"],de=200,me=/^\d{4}-\d{2}-\d{2}/;function P(e){const t=e==null?void 0:e.match(me);return t?t[0]:void 0}function ue(e){var h,y;const{data:t,body:a}=X(e),o=f(t,"slug"),n=f(t,"title");if(!o||!n)return null;let i=ne(a);((h=i[0])==null?void 0:h.t)==="h"&&i[0].level===1&&(i=i.slice(1)),i=i.map(l=>l.t==="h"&&l.level===1?{...l,level:2}:l);const r=i.map(re).join(" ").split(/\s+/).filter(l=>/[A-Za-z0-9₹]/.test(l)).length,s=((y=i[0])==null?void 0:y.t)==="p"?i[0].c:null,c=s?i.slice(1):i,p=ce[o],g=P(f(t,"date"))??(p==null?void 0:p.published)??"",m=P(f(t,"updated"))??(p==null?void 0:p.modified)??g;return{slug:o,path:`/blog/${o}`,title:n,description:f(t,"description")??"",keywords:v(t,"keywords").length?v(t,"keywords"):v(t,"tags"),author:f(t,"author")??"Gargoyle",status:f(t,"status")??"",category:f(t,"category")??le[o]??"Journal",datePublished:g,dateModified:m<g?g:m,wordCount:r,readingMinutes:Math.max(1,Math.ceil(r/de)),lead:s,blocks:c,sections:c.flatMap(l=>l.t==="h"&&l.level===2?[{id:l.id,text:l.text}]:[]),related:v(t,"related").length?v(t,"related"):he[o]??[]}}const x=e=>{const t=N.indexOf(e);return t===-1?N.length:t},T=Object.keys(G).sort().map(e=>ue(G[e])).filter(e=>e!==null).sort((e,t)=>t.datePublished.localeCompare(e.datePublished)||x(e.slug)-x(t.slug)),xe=Array.from(new Set([...T].sort((e,t)=>x(e.slug)-x(t.slug)).map(e=>e.category)));T.map(e=>e.path);function pe(e){return T.find(t=>t.slug===e)}function Ae(e,t=2){const a=e.related.map(pe).filter(n=>!!n&&n.slug!==e.slug),o=T.filter(n=>n.slug!==e.slug&&!a.includes(n));return[...a,...o].slice(0,t)}const ge=["January","February","March","April","May","June","July","August","September","October","November","December"];function ye(e){const[t,a,o]=e.split("-").map(Number);return!t||!a||!o?"":`${o} ${ge[a-1]} ${t}`}function Te({posts:e,headingLevel:t=2,ruled:a=!1}){const o=t===2?"h2":"h3";return d.jsx("ol",{className:`bl-list${a?" bl-list--ruled":""}`,children:e.map((n,i)=>d.jsx("li",{children:d.jsxs(C,{to:n.path,className:"bl-row",children:[d.jsx("span",{className:"bl-num","aria-hidden":"true",children:String(i+1).padStart(2,"0")}),d.jsx("span",{className:"bl-cat",children:n.category}),d.jsxs("div",{className:"bl-main",children:[d.jsx(o,{className:"bl-title",children:n.title}),n.description&&d.jsx("p",{className:"bl-desc",children:n.description})]}),d.jsxs("div",{className:"bl-meta",children:[d.jsxs("span",{children:[n.readingMinutes," min read"]}),n.dateModified&&d.jsxs("time",{dateTime:n.dateModified,children:["Updated ",ye(n.dateModified)]})]})]})},n.slug))})}const K="https://gargoyle.in",W="Gargoyle",O="Gargoyle HomeKit India",A="/blog",fe="The Gargoyle Journal",He=`Smart Home Journal | ${O}`,we="Honest guides on Apple HomeKit: pricing, privacy, installation, and what a smart home actually costs in India. Written by the Gargoyle team.",Ie="en_IN",j="en-IN",b=e=>`${K}${e}`,Se=e=>`${e.title} | ${O}`,M={"@type":"Organization",name:W,url:K,logo:{"@type":"ImageObject",url:b("/logos/logo.svg")}},D={"@type":"Blog","@id":`${b(A)}#blog`,name:fe,url:b(A)};function be(e){return e.author===W?{"@type":"Organization",name:W,url:K}:{"@type":"Person",name:e.author}}function F(e){return{"@type":"BreadcrumbList",itemListElement:e.map((t,a)=>({"@type":"ListItem",position:a+1,name:t.name,item:b(t.path)}))}}function U(e){return{"@type":"BlogPosting","@id":`${b(e.path)}#article`,headline:e.title,description:e.description,url:b(e.path),datePublished:e.datePublished,dateModified:e.dateModified,articleSection:e.category}}function qe(e){return{"@context":"https://schema.org","@graph":[{...D,description:we,inLanguage:j,publisher:M,blogPost:e.map(U)},F([{name:"Home",path:"/"},{name:"Journal",path:A}])]}}function We(e){const t=b(e.path);return{"@context":"https://schema.org","@graph":[{...U(e),mainEntityOfPage:{"@type":"WebPage","@id":t},inLanguage:j,keywords:e.keywords.join(", ")||void 0,wordCount:e.wordCount,timeRequired:`PT${e.readingMinutes}M`,author:be(e),publisher:M,isPartOf:D},F([{name:"Home",path:"/"},{name:"Journal",path:A},{name:e.title,path:e.path}])]}}function ve(e){return JSON.stringify(e).replace(/</g,"\\u003c")}function Ke({data:e}){return d.jsx("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:ve(e)}})}const Ee=`
.bl-s { padding: var(--section) var(--margin) 0; }
.bl-s--last { padding-bottom: var(--section); }
.bl-top { padding-top: var(--space-144); }

/* Topic filter: underline tabs that scroll sideways when they do not fit */
.bl-tabs { overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
.bl-tabs::-webkit-scrollbar { display: none; }
.bl-tabs button { flex: none; white-space: nowrap; }

/* Post rows: a numbered list on rules, no boxes */
.bl-list--ruled { border-top: 1px solid var(--ink); }
.bl-list > li { border-bottom: 1px solid var(--line); }
.bl-row {
  display: grid; grid-template-columns: repeat(12, 1fr); column-gap: var(--gutter); align-items: start;
  padding: var(--space-20) 0 var(--space-36);
}
.bl-num { grid-column: 1 / 2; color: var(--slate); }
.bl-cat { grid-column: 2 / 4; color: var(--slate); }
.bl-main { grid-column: 4 / 10; display: flex; flex-direction: column; gap: var(--space-12); }
.bl-title {
  font-size: var(--fs-title); font-weight: 500; line-height: 1.05; letter-spacing: -.035em; text-wrap: balance;
  text-decoration: underline; text-decoration-color: transparent; text-decoration-thickness: 1px; text-underline-offset: 6px;
  transition: text-decoration-color var(--dur-quick);
}
.bl-row:hover .bl-title { text-decoration-color: currentColor; }
.bl-desc { color: var(--slate); max-width: 60ch; }
.bl-meta { grid-column: 10 / 13; display: flex; flex-direction: column; align-items: flex-end; gap: var(--space-4); color: var(--slate); text-align: right; }

/* Post */
.bp-top { padding-top: var(--space-144); }
.bp-crumb { grid-column: 1 / 13; margin-bottom: var(--space-24); color: var(--slate); }
.bp-crumb a { transition: color var(--dur-quick); }
.bp-crumb a:hover { color: var(--ink); }
.bp-head > h1 { grid-column: 1 / 11; margin-bottom: var(--space-72); }
.bp-body { align-items: start; }
.bp-body > .g-article { grid-column: 1 / 8; }
.g-article .bp-lead { font-size: 24px; line-height: 1.28; letter-spacing: -.018em; margin-bottom: var(--space-24); }
.bp-prose h2, .bp-prose h3, .bp-prose h4 { scroll-margin-top: calc(var(--space-72) + var(--space-40)); text-wrap: balance; }
.bp-prose h3 { font-size: 24px; font-weight: 500; line-height: 1.2; letter-spacing: -.022em; margin: var(--space-36) 0 var(--space-12); }
.bp-prose h4 { font-size: 18px; font-weight: 500; line-height: 1.4; margin: var(--space-28) 0 var(--space-8); }
.bp-prose strong { font-weight: 500; }
.bp-prose code { font-size: .9em; }
.bp-prose ul, .bp-prose ol { margin: 0 0 1em; }
.bp-prose li { position: relative; padding-left: var(--space-36); margin-bottom: .6em; font-size: 18px; line-height: 1.6; letter-spacing: -.005em; }
.bp-prose ul > li::before {
  content: ''; position: absolute; left: 6px; top: .72em; width: 5px; height: 5px;
  border-radius: var(--radius-round); background: var(--slate);
}
.bp-prose ol { counter-reset: bp-ol; }
.bp-prose ol > li { counter-increment: bp-ol; }
.bp-prose ol > li::before { content: counter(bp-ol, decimal-leading-zero); position: absolute; left: 0; top: 3px; font-size: 15px; color: var(--slate); }
.bp-prose li a, .bp-prose blockquote a { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
.bp-prose blockquote { border-left: 1px solid var(--ink); padding-left: var(--space-20); margin: var(--space-28) 0; }
.bp-prose hr { border: 0; border-top: 1px solid var(--line); margin: var(--space-48) 0; }
.bp-end {
  display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-16) var(--space-28);
  margin-top: var(--space-72); padding-top: var(--space-28); border-top: 1px solid var(--ink);
}

/* In this post: a sticky list of the subheads, the one being read in ink with a lamp dot */
.bp-toc { grid-column: 9 / 13; position: sticky; top: calc(var(--space-72) + var(--space-40)); }
.bp-toc > p { color: var(--slate); padding-bottom: var(--space-12); }
.bp-toc ol { border-top: 1px solid var(--ink); }
.bp-toc li { border-bottom: 1px solid var(--line); }
.bp-toc a {
  display: flex; align-items: center; justify-content: space-between; gap: var(--space-12);
  min-height: var(--row); padding: 10px 0; color: var(--slate); transition: color var(--dur-quick);
}
.bp-toc a:hover, .bp-toc a[aria-current] { color: var(--ink); }
.bp-toc a::after {
  content: ''; flex: none; width: 8px; height: 8px; border-radius: var(--radius-round);
  background: var(--lamp); box-shadow: var(--shadow-ring); opacity: 0; transition: opacity var(--dur-quick);
}
.bp-toc a[aria-current]::after { opacity: 1; }

.bp-related .g-head { margin-bottom: var(--space-72); }

.bp-missing h1 { margin-bottom: var(--space-40); }

@media (max-width: 980px) {
  .bl-row { grid-template-columns: auto 1fr; row-gap: var(--space-8); padding-bottom: var(--space-28); }
  .bl-num { grid-column: 1; }
  .bl-cat { grid-column: 2; }
  .bl-main, .bl-meta { grid-column: 1 / -1; }
  .bl-main { margin-top: var(--space-4); }
  .bl-meta { flex-direction: row; flex-wrap: wrap; align-items: baseline; gap: 0 var(--space-16); text-align: left; }
  .bp-head > h1 { grid-column: 1 / 13; margin-bottom: var(--space-48); }
  .bp-body > .g-article { grid-column: 1 / 13; }
  .bp-toc { display: none; }
  .g-article .bp-lead { font-size: 20px; }
  .bp-prose li { padding-left: var(--space-28); }
}
`;export{He as B,Ke as J,Ie as L,Te as P,W as S,O as T,we as a,fe as b,xe as c,Ee as d,qe as e,b as f,A as g,K as h,pe as i,Ae as j,Se as k,ye as l,We as m,T as p,se as s};
