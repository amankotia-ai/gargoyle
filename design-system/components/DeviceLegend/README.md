# DeviceLegend

The frosted panel at the top right of the hero that lists every controllable system on the 3D house, each row a full-width toggle, with "All on" in the header.

## Anatomy
- Position: absolute, right `--margin`, top `space-132`, `z-overlay`. Width: three grid columns plus half a gutter, min 300px.
- Surface: `glass` fill, `blur-glass` (18px) backdrop blur, `radius-none`. Padding 4px 16px 6px.
- Header: 44px row, title left ("Five systems on the Hill House"), "All on" / "All off" as an underlined text button right.
- Rows: 44px, grid `30px 1fr auto 30px`: number (slate), name, product code (slate), `g-toggle`. 1px `line` above each row.

## Behaviour
- Clicking a row toggles that device in the scene, its hotspot and its toggle together (`data-k`).
- Hovering a row opens its hotspot label (`.hi`) and pauses rotation for 5s.
- If the device faces away from the camera when its row is clicked (`facing < 0.3`), the camera eases to that device's preferred azimuth (see the Hero scene section).
- "All on" turns everything on; when everything is on it reads "All off".
- Hidden below 980px; there, hotspots alone carry the interaction.

## Rules
- Five rows maximum. The legend is a key to the house, not a catalogue.
- Codes are the real product model (T2, E1, U100, G5 Pro, T1), in slate, so a buyer can look them up.
