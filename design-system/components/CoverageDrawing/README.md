# CoverageDrawing

An isometric line drawing of the house that shows what each device reaches: light pools in lamp, camera view in mist, numbered markers where the devices are. It explains a design at a glance and stands in for the 3D hero where WebGL is unavailable.

## Anatomy
- `svg.g-axon`, built from boxes in a true isometric projection (x and y at 30°, z up). Faces take the page's own tones: top `paper`, left `cream`, right `track`. Edges 1px `ink`, non-scaling.
- Data layers: `.pool` (lamp at 40%) for light on the ground, `.lit` (lamp) for lit glass and an open, lit doorway, `.cone` (mist-tint edged in mist) for camera and sensor reach, `.gl` (mist-tint) for unlit glass. Layers fade over `--dur-draw`.
- Markers (`.mk`): 13px-radius ink discs with white numerals; `.on` turns them lamp, matching the hero's device states.
- Caption (`g-figcap`): an ID in mist ("Fig. 1"), the drawing's name, and a key (`g-key`) on the right for every data colour used.
- Beside it, the device legend (`g-legend--static`) in the same order as the markers, inside one `data-g="devices"` scope. Layers carry `data-layer="<key>"` and markers `data-mk="<key>"`; on `g:devices` the page toggles `.off` on layers and `.on` on markers, so switching a row shows what that device reaches.

## Rules
- One drawing per idea: coverage, wiring, or a single room. Never all three in one figure.
- Only lamp and mist carry data. Faces stay in page tones so the data reads first.
- Every drawing gets a caption with an ID and a key, and an accessible name that says what the drawing shows.
- Draw from the real house plan when it is a client's proposal; the Hill House is for marketing.
- Pattern from the architecture deck reference: its site axonometric (drawn from code), figure IDs in the accent colour and drawing keys.
