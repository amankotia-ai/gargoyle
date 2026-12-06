# StatGrid

Four proof points as a two-by-two grid: a category and a numbered marker, a display-size figure with its unit in slate, a heading and one sentence of proof.

## Anatomy
- `ol.g-stats`: two columns, gutter `--gutter`, row gap `space-72`.
- Item: 1px `ink` top rule, 14px padding. Top row: category in `slate`, `g-num` marker (30px ink disc) right.
- Figure: `figure` style (fluid to 112px, line-height 0.8, -0.05em, 500), nudged -4px left. Unit: 24px `slate`. 40px above, 20px below.
- Heading (`heading`) then a `slate` sentence, max 34ch.
- Hover: the marker turns lamp, and its twin marker in the paired drawing (if any) lights too.

## Rules
- Every number must be true and sourced. The preview's four come from Gargoyle's own service terms: reply under four hours, no third-party cloud, the Home app, lifelong 24/7 support.
- No invented counts of homes or devices until the founder supplies them.
- Use the figure for the number only. Never a word ("Fast") in figure size.
- Pair with a line drawing on the left (columns 1 to 5, sticky at 112px from the top) whose numbered markers match. For Gargoyle: a section through a wall showing hub, relay, switch and sensor.
