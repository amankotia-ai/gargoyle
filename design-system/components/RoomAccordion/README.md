# RoomAccordion

A numbered list of rooms in columns 1 to 4; opening one reveals a short story of what the house does there and the devices behind it, while the live house in columns 5 to 12 walks its camera to that room and switches its systems on.

## Anatomy
- `ol.g-rooms` with `data-g="rooms"` and `data-shots` pointing at the picture block. 1px `ink` bottom rule.
- Row button: grid `44px 1fr auto`, 16px vertical padding, `slate` until hovered or open, then `ink`. A lamp dot on the open row.
- Rules: 1px `line` between rows; the first row, the open row and the row after it take `ink`.
- Body (`g-more`): animates `grid-template-rows` 0fr to 1fr over `--dur-fold` with `--ease-swift`. A paragraph (max 44ch) and a `g-spec`, both indented 44px.
- Picture (`g-shots`): one live canvas (`.g-shots canvas`) running `rooms(canvas, list)` from the shared house kit, `scene/house-scene.js`. The canvas has `role="img"` and an `aria-label` naming the view, and fades in over `--dur-scene` when its first frame is drawn. Bleeds off the right margin. Aspect 1536 / 1088.

## Behaviour
- One open at a time. When the section is at least 40% in view it auto-advances every 7s until the visitor clicks a row.
- Opening a room walks the camera from wherever it is to that room's preset over 1.6s with smoothstep, and switches that room's systems on and the rest off. Four presets: Entrance (front door, living room lights), Living room (lights), Bedroom suite (shades, lights), Garden (garden lights, cameras).
- Systems change over 1.5s with smoothstep, as in the hero.
- The scene reads its page colour from the CSS background of the block it sits in, so fog, backdrop and haze match the section. In the dark theme it switches to a night light rig.
- Reduced motion: the camera cuts to the room instead of walking, and systems switch in .3s.

## Rules
- Write each room as a little scene in the second person, present tense: what happens, not what is installed. The devices go in the spec rows.
- Four to five rooms, each with a camera preset in the house kit.
- Every room picture is the house kit, never a photograph.
