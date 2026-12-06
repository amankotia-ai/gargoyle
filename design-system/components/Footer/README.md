# Footer

The only night section on the page: a closing call to action beside a house elevation whose windows light up when the pointer enters, then four link columns, a newsletter field and the legal line.

## Anatomy
- `footer.g-end` with `data-theme="dark"`: every token flips (stone to #161715, ink to cream, slate lightens to #9a988f), and the primary button becomes a lamp fill.
- Call to action (`g-cta`): h2 `display` plus button in columns 1 to 5; elevation drawing (`g-elev`) in columns 6 to 12, bottom-aligned. 168px below.
- Elevation: the house as a front elevation in 1.2px strokes, `line` for ground and planting, window rectangles that fill with `lamp` at 55% on hover (`--dur-draw`). It mirrors the hero: the house the visitor switched on at the top is the house that lights up at the bottom.
- Footer grid (`g-foot`): 1px `line` top rule, 28px padding, 96px row gap. Brand (light logo pair) columns 1 to 3; three link columns of two each; newsletter columns 10 to 12; legal row full width in `small` `slate`.

## Rules
- Column heads in `slate` 15px regular, links in ink that turn lamp on hover.
- The address is the studio's real town. No phone number in the footer unless the founder wants calls; WhatsApp is the channel.
- One newsletter field, underline style (`g-inline`). Name it for what it is ("Notes from the hills"), not "Newsletter".
