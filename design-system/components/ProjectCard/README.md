# ProjectCard

A finished install shown as a still from the house kit, a caption bar (number, name, year) and two lines of facts, laid out three across at deliberately unequal sizes.

## Anatomy
- `figure.g-pj`: picture (`g-ph`, overflow hidden, `cream` behind while it draws), caption grid `44px 1fr auto` under a 1px `ink` rule (number and year `slate`), then a `slate` paragraph with the town in `ink`.
- Picture: a `canvas` with `role="img"`, an `aria-label` naming the project and `data-model` naming its house. `stills(items)` from the shared house kit, `scene/house-scene.js`, draws every card: one shared renderer paints each picture into its card's 2D canvas, which fades in over `--dur-scene`.
- Sizes: a 1:1 picture across 5 columns, 3:4 across 4, 4:5 across 3. Tops aligned, bottoms free.
- Hover: the picture eases to scale 1.035 over `--dur-drift` with `--ease-settle`.

## Pictures
- One model per project, built in the house kit to match the install's form. The kit has three: `villa`, `bungalow` (a tea estate bungalow among rows of tea bushes) and `apartment` (five storeys). A new install with a different form gets a new model, not a photograph.
- Stills follow the theme: their fog takes the `cream` of the picture block, and in the dark theme (`[data-theme="dark"]`) they are redrawn at night.

## Rules
- Real projects only, with the owner's permission. The preview's three are placeholders and must not ship.
- Facts line: town in ink, district or state, then device count and systems. No adjectives.
- If the founder agrees to name the architect, it goes at the end of the facts line (the reference does this, and it is a quiet way to court architects as a channel).
- Section head for this block is mirrored: proof sentence in columns 1 to 4, h2 right-aligned in 5 to 12 ("Built, then lived in.").
- Every project picture is the house kit, never a photograph.
