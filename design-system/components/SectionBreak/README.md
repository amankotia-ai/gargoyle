# SectionBreak

The house at night inside the dark footer: the one breaker that lets a section dissolve instead of stepping. A live Three.js scene drawn by `band(canvas, opts)` from the shared house kit, `scene/house-scene.js`; not a picture file. It is breaker 4 of section 08 of the brand book, which has the reasoning. Breakers 2 and 3 there belong to other components (a device scene standing on its section, and CoverageDrawing's rising fade).

The horizon band (breaker 1, a strip of forest and lawn between two sections) was removed on 6 December 2026. Flat sections meet on the hard `stone` to `cream` step. Don't bring it back.

## Anatomy
- `div.g-nighthouse.g-fade-b` at the top of the Night footer (`data-theme="dark"`), holding one `aria-hidden` canvas. 360 to 520 px tall (`clamp(360px, 38vw, 520px)`). The villa from the back with every system on. It calls `band()` with `model: 'villa'`, `night: true` and all five systems on.
- `.g-fade-b` is the six-stop bottom mask (19%), the same curve as the hero's. bundle.css also keeps `.g-fade-t` (top 15%, for drawings that rise into a section) and `.g-fade-tb` (both edges).
- The canvas fades in over `--dur-scene` when its first frame is drawn (`.ready`).

## Behaviour
- The house is fogged into the footer colour and lit by the night light rig, so the lit house dissolves into the dark footer.
- It reads its colours from CSS, never from the scene, and redraws when the theme changes.
- It draws only while it is on screen.
- `.no3d` on `<html>` hides the canvas.

## Rules
- Use the house at night once, in the Night footer only.
- Never hard-code a fog colour.
- Never give it its own background, a hairline or a shadow. If an edge shows, the fog or the page colour is wrong.
- It carries no content: the canvas stays `aria-hidden`.
- It is the house kit, never a photograph.
