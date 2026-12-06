# SectionHead

Every section opens the same way: a display-size h2 across columns 1 to 8 and a lead paragraph across 9 to 12, bottom-aligned, then 96px of air before the content.

## Anatomy
- Grid: `g-grid g-head`, `align-items: end`, `margin-bottom: space-96`.
- h2: `display` (fluid 52 to 112px, 500, 0.95, -0.045em), `text-wrap: balance`, ends with a full stop.
- Lead: `lead` (24px, 400, 1.28, -0.018em). The last clause may sit in a `<span>` that drops to `slate`, making a two-tone sentence: the claim in ink, the proof in slate.

## Variants
- Mirrored (projects): copy in columns 1 to 4, h2 right-aligned in 5 to 12.
- Stacked (stats, rooms): h2 alone with `margin-bottom: space-96`.

## Rules
- Headlines are short declarative sentences of two to six words: "Five systems, one Apple Home." "Closed is where it counts." Never a question, never a colon, never an exclamation mark.
- The lead adds one fact, not a second headline.
- Below 980px everything stacks and the lead gets 40px top margin.
