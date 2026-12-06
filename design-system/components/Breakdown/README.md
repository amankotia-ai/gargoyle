# Breakdown

A share of a whole drawn as a hundred thin slats, coloured by part, with a legend under each share and the figures below a hairline.

## Anatomy
- Headline pair: a `g-amount` figure (here without the ₹ sign) in columns 1 to 4 and a two-tone `lead` sentence in 5 to 10.
- `figure.g-share` holds the boundaries: set `--a` and `--b` on it (72% and 87% by default) so the bar and its legend agree.
- `div.g-slats`: 56px tall. First share `ink`, second `mist`, third `mist-tint`. A repeating mask cuts it into 100 slats, so each slat is one percent.
- `figcaption.g-slats__legend`: a grid whose columns match the shares; each label sits under its own share, coloured to match (ink, mist, slate).
- `dl.g-metrics`: three columns under a `line` rule; each value (24px) above its label (slate).

## Rules
- Only figures that follow from Gargoyle's pricing. Installation at 20% and GST at 18% of hardware make hardware about 72% of any installed price (consultancy aside), so this chart is true for every estimate.
- At most three shares. Shares must differ in lightness (ink, mist, mist-tint), never by hue alone.
- Give the chart an accessible name that states every share.
- Pattern from the architecture deck reference's carbon comparison.
