# Steps

A one-line progress indicator for the decision flow: numbered discs joined by short rules, the current step in ink.

## Anatomy
- `ol.g-steps` with `aria-label="Progress"`; each `li` holds a `span.n` and the step name.
- Discs 24px, `shadow-inset` ring, numbers weight 500. Joining rules 40px of `track`.
- The current step takes `aria-current="step"`: ink disc, white numeral, ink label at weight 500. Others stay slate.

## Rules
- Three steps for the main flow: Estimate, Choose a plan, Book a visit. Never more than four.
- It sits centred in the flow's header bar, between the brand and the account or back link.
- Steps are labels, not links. Going back is the header's back link.
- Taken from the offer reference, which uses the same structure.
