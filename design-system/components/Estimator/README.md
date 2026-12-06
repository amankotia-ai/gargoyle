# Estimator

The site's main conversion tool, rebuilt in the reference's configurator layout: five room tabs, a plan of the room that redraws as you change it, four parameters, and a sheet on the right that keeps a running, itemised, installed price.

## Anatomy
- Section on `cream`. Category tabs (`g-ptabs`) for rooms: Entrance, Living room, Bedroom, Kitchen, Garden.
- Stage (`g-est__stage`, columns 1 to 8, 460px): a plan drawing in the line-drawing style. Walls 6px ink; furniture dashed slate; each bulb a 6px circle in a lamp pool; numbered markers (`g-num` style) for hub, lights, shades, switch, sensor. A 3D bay (as in the reference) is a later upgrade, the "Scene" view.
- Stage bar (`g-est__ui`): scale note in slate left, view switch (Plan / Wiring / Scene) right, under a 1px ink rule.
- Params (`g-est__params`): four `g-param` blocks: Room size (range), Bulbs (range), Shades (segmented), Hub (segmented).
- Sheet (`g-est__sheet`, columns 9 to 12, spanning the stage rows): room name in `display`, room and size in `heading`, underline tabs Devices / Breakdown, a `g-spec`, the price row (label slate, amount 24px 500) under an ink rule, the full-width primary button, and a slate running note.

## Pricing logic shown in the preview
Real catalogue selling prices (Items.csv, Pricing.tsx): HomePod mini ₹10,900, HomePod ₹32,900, Apple TV 4K ₹14,900, Bulb T2 ₹2,600, Switch Z1 Pro four gang ₹6,500 (one per four bulbs), Curtain driver E1 ₹16,000 per window, Motion sensor P2 ₹4,700 (one per 250 sq ft). Total = hardware + 18% GST on hardware + installation at 20% of hardware. Consultancy is quoted by pincode (₹20,000 / ₹30,000 / ₹50,000 tiers) and listed, not added. The production estimator keeps its existing logic; this layout is its new face.

## Rules
- Every number updates live; nothing waits for a submit.
- Money is always "₹" plus Indian grouping: ₹89,562, ₹1,24,500.
- The total is labelled "Indicative price, installed", and the note under the button says the final quote follows a site visit. Never present the estimate as a quote.
- "Add to my home" collects rooms into one home estimate; the note shows the running count and total. The next step from a full home is "Book a consultation" with the estimate attached.
- The sheet must stay visible while params change: on wide screens it spans the stage height; below 980px it follows the params.
