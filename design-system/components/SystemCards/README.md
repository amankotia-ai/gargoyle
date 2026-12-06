# SystemCards

The five Gargoyle systems side by side, each a column with its number and products, a line drawing that acts out the system on hover, a heading and three spec rows.

## Anatomy
- `ol.g-systems`: five equal columns under a 1px `ink` rule; 1px `line` between columns. First and last columns lose their outer padding so the row aligns with the grid.
- Top row: number left, product codes right, both `slate`.
- Drawing (`svg.g-draw`): 212px tall (less when the column is narrower than the drawing, keeping its proportions), 36px above and 28px below. See Line drawings below.
- Heading (`heading`, 24px) with a lamp dot that scales in on hover (`--dur-base`).
- Spec list (`g-spec`): three rows, label in slate left, value right.

## Line drawings
The house style for every illustration on the site: architectural front elevations, as the reference draws them.
- Drawn on a 200 x 212 box, standing on a 2.6px ground line at y 208 (`.th`). Roughly 13mm to a unit indoors, so tables, chairs and doors are true to scale against each other.
- Three weights that never scale (`vector-effect: non-scaling-stroke`), round caps and joins:
  - 1.2px `ink` for outlines.
  - 0.8px `slate` hairlines (`.hl`) for detail: pleats, timber grooves, grilles, wall hatching, the hills through a window.
  - 2.6px for the ground.
- Dashed `slate` 3/4 for invisible things: airflow, camera sight lines (`.ds`); solid `slate` for their arrowheads and signal arcs (`.sl`).
- Fills only where something is solid: glass is a 5% `ink` wash (`.gl`); fabric, timber, devices and figures are `cream` (`.fab`) so they hide what is behind them; keypad dots are `ink` (`.ink`).
- Light is `lamp`: a wash at 38% (`.lit`, 22% for the camera's view with `.soft`, 58% on dark pages), a filled bulb (`.bulb`) and device LEDs (`.led`). Labels sit on `lamp` chips (`.chip`, `text.xs`).
- Motion only when on: hover the card, or `.on` on the svg. Touch screens have no hover, so the site adds `.on` while a drawing is at least 60% in view. `--dur-draw` (0.9s) with `--ease-draw`, `transform-box: fill-box` so each part moves about its own hinge. Steps that follow another wait for it: the door opens 0.15s after the bolt, detection lands 0.3s after the view lights.
- One source: `src/site/design/SystemDrawing.tsx` holds the markup for the site; this preview carries the same markup.

| System | Rest | On |
|---|---|---|
| 01 Lighting | dome pendant over a dining table, two chairs, a switch on the wall | bulb and switch LED light, a cone of light falls on the table |
| 02 Shades | pinch-pleat curtains drawn on a ceiling rail, a Curtain E1 motor at each leading edge | panels gather to the sides (`scaleX(.2)`) with their motors (`.tl`, `.tr`), daylight fills a window onto the hills |
| 03 Climate | split AC above a sofa, vane closed; a wall sensor reads 28° | the sensor signals, the vane opens, air falls toward the sofa, the sensor reads 24° (`.out` and `.fade`) |
| 04 Access | grooved timber door under a concrete canopy, keypad lock and lever, bolt thrown, video doorbell, planter | doorbell and lock light, the bolt draws back, then the door swings open on its hinge (`.hinge`, `scaleX(.24)`) onto a lit hall |
| 05 Cameras | bullet camera under the eave of a hatched wall section, sight lines over a person walking a dog | camera LED lights, the view glows, then detection boxes frame the person and the pet (`.pop`) |

## Rules
- Each column links to its system page. Clicking a card on the home page may also preselect that system in the estimator.
- Spec values are short facts a buyer cares about, never marketing adjectives. Every value must be true of the product named in the top row.
- Two columns below 980px with a gutter between them, no column rules, a `line` rule between rows. Below 560px each spec row stacks its label over its value.
