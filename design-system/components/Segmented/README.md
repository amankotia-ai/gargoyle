# Segmented

A row of 30px pills for choosing one of two to four short options, always inside a param block that shows the current value above it.

## Anatomy
- Param block (`g-param`): label in `slate`, current value in weight 500 (`<output>`), then the control. Min height 104px so a row of params aligns.
- Pills: height `chip` (30px), 0 12px padding, `radius-pill`, `shadow-inset` outline, 6px gap, wrap allowed.
- Selected: `ink` fill, `on-ink` label, no outline.

## Rules
- Two to four options of one to three words. More options: use category tabs.
- Mark the group `data-g="select"`; the bundle sets `on` and `aria-pressed` and emits `g:select`.
- A param that does not apply takes `na`: the control drops to 30% opacity and stops taking input, the label stays readable.
- Never colour a segment. Selection is ink, not lamp: lamp is reserved for "on".
