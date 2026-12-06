# Gargoyle Design System

Gargoyle designs, installs and looks after Apple Home systems for houses in the hills of North Bengal and Sikkim, and for homes across India. This system is the visual and written language of the rebuilt gargoyle website: quiet stone pages, one warm lamp colour that only ever means "on", line drawings for every device, and a full-scale 3D house at the top of the home page that the visitor can turn and switch on.

It was derived from three references and rebuilt for Gargoyle's product, buyers and region: a window and door maker's home page built around an interactive 3D villa (grid, type, hero, line drawings), a two-offer checkout step (the decision flow), and an architecture competition deck (isometric drawings, figure captions, data and timeline). Section 05 lists what came from each, and what was changed and added.

## The idea in one line

**The house is the interface.** Every page shows the home, not the gadgets: a lit window, a closed shade, a locked door. Devices appear as small numbered markers and as names in spec rows, never as product glamour shots.

## Principles

1. **Show the home doing something.** A light on at dusk beats a product shot of a bulb. Every system card, room and hotspot describes a moment in the house.
2. **One signal colour.** `lamp` (#f6c15a) means on, active, selected or "this one". It is never decoration, never body text, never a background for a section. If everything glows, nothing is on.
3. **Rules, not boxes.** Structure comes from 1px `ink` and `line` rules, the 12-column grid and generous space. No cards with shadows, no rounded panels, no gradients. The only round things are pills, dots and knobs.
4. **A lift means your choice.** The one exception to rule 3 is the decision flow (choosing a plan, booking a visit): choices sit in a rounded `cream` tray and the chosen one lifts onto `paper` with `shadow-lift`. Because elevation appears nowhere else, it reads instantly as "this is what you picked".
5. **Quiet type, big moments.** One family (Inter Tight), weight 400 and 500, and 350 for the one money figure. Display size for one sentence per section; everything else at 15px.
6. **Numbers are honest.** Prices come from the catalogue, always with tax shown and "indicative" said out loud. Claims on the page are ones Gargoyle can prove.
7. **Mist, not chrome.** The 3D scene fades into the page colour like hills into cloud. Nothing on the site looks like a tech product launch.

## Colour

Two themes: **Day** (default, stone pages) and **Night** (only the closing call to action and footer, `data-theme="dark"`).

| Token | Day | Night | Role |
| --- | --- | --- | --- |
| `stone` | #e8e5de | #161715 | Page ground. Every section unless stated. |
| `cream` | #f1eee6 | #1f201e | Raised ground: estimator section, trays, glass panels, the ground behind a picture while it draws. |
| `paper` | #faf8f3 | #262724 | The chosen option in the decision flow, always with `shadow-lift`. |
| `ink` | #1c1d1f | #f1eee6 | Text, rules, primary button, numbered markers. |
| `slate` | #63625c | #9a988f | Secondary text: captions, column heads, spec labels. 4.86:1 on stone (Day), 6.22:1 (Night). |
| `line` | ink at 16% | cream at 18% | Hairline rules between rows. Never text. |
| `track` | ink at 22% | cream at 26% | Range tracks, toggle off state, input underlines. |
| `lamp` | #f6c15a | #f6c15a | The signal. On states, the dot in the button, the active knob, lit windows. |
| `on-lamp` | #1c1d1f | #1c1d1f | Text and dots on a lamp fill. 10.2:1. |
| `error` | #a3362c | #f08a7e | Validation only. 5.35:1 on stone, 7.4:1 on night. |
| `mist` | #3d607c | #8fb0c9 | Information in drawings and data: coverage, the later phase of a plan, figure IDs. 5.28:1 on stone. Never an interactive state. |
| `mist-tint` | #a3b7c8 | #34495a | Fills under mist: coverage cones, the pale share of a breakdown. Never text. |

Scene tokens (`scene-*`) are material colours for the 3D house (plaster, concrete, paving, frames, glass, sky, ground, lamp glow). They are for the house kit's shaders, not for UI.

Rules:
- Never put `lamp` text on `stone` or `cream` (1.32:1). Lamp is a fill or a dot.
- Lamp is "on", mist is "information". They differ in both hue and lightness, so a drawing that uses both reads without colour vision.
- `slate` is the only grey for text. Do not invent lighter greys for "subtle" copy; they fail contrast.
- Focus is always visible: `shadow-focus` (a stone gap and a 2px ink ring by day, lamp ring by night).

## Type

**Inter Tight**, hosted by Google Fonts, weights 400 and 500, with tabular figures everywhere. Fallback: Helvetica Neue, Arial.

| Style | Size / leading | Weight | Use |
| --- | --- | --- | --- |
| `display` | 112px / .95, fluid 52 to 112 | 500 | h1 and h2, one per section, sentence case with a full stop. |
| `figure` | 112px / .8 | 500 | Big numbers in the stat grid. |
| `amount` | 72px / 1, fluid 48 to 72 | 350 | The money figure in a plan choice, with a small raised ₹ in slate. |
| `title` | 40px / 1.05, fluid 30 to 40 | 500 | Article subheads, estimator total. |
| `heading` | 24px / 1.2 | 500 | h3, card titles, tab labels. |
| `lead` | 24px / 1.28 | 400 | Section intro beside an h2; may turn slate halfway for a two-tone sentence. |
| `prose` | 18px / 1.6 | 400 | Journal body only, 64ch max. |
| `body` | 15px / 1.5 | 400, 500 for buttons | Everything else. |
| `small` | 13px / 1.4 | 400 | Labels in drawings, legal line. |

Two of the three references use Inter Tight: the 3D villa page loads 400 to 600, the deck uses 350 to 600. Load it as `Inter+Tight:wght@350..500`. The current Gargoyle site uses Anton and Playfair Display; moving to one sans is a brand decision for the founder (see Open questions).

## Space and grid

- 12 columns, 24px gutter, 40px page margin (20px below 980px).
- Sections are 168px apart (96px below 980px). Section heads leave 96px before content.
- Spacing steps: 4, 8, 12, 16, 20, 24, 28, 36, 40, 48, 72, 96, 132, 144, 168. `chip` (30px) is the numbered marker; `row` (44px) is a list or spec row.
- Radius: none for everything rectangular, `radius-pill` for buttons, segmented controls and toggles, `radius-round` for dots, markers and knobs. In the decision flow only: `radius-tray` (28px) for the tray, `radius-card` (20px) for a choice inside it, `radius-inner` (12px) for a box inside a choice. 28 minus the 8px tray padding is 20, so the corners nest.

Full layout rules: section 01.

## Drawings and imagery

- **Line drawings** explain each system: 1.2px `ink` strokes that never scale, a 4.5% ink wash for glass, dashed `slate` for furniture and moving parts, `lamp` pools for light. On hover the drawing does what the device does (shades close, bulbs light, the lock bolt slides). See SystemCards.
- **Every picture of a home is a Three.js scene** from the shared house kit, `scene/house-scene.js`, or a still captured from it: the hero, the room accordion, project cards, section breakers and any poster. No photographs, no stock, no AI renders. The kit builds every house in code and paints every texture at load, so there is nothing to shoot or commission.
- **Isometric drawings** (CoverageDrawing) show the whole house and what each device reaches: faces in page tones, data in lamp and mist, numbered markers, and a caption with a figure ID in mist and a key.
- **The 3D Hill House** is the hero. See section 03, with the exact engine values in section 07.
- **Section breakers** (SectionBreak) use the same kit: the house at night in the footer. Between flat sections the page steps from `stone` to `cream` with no breaker. See section 08.

## Iconography

There is no icon set, deliberately. The system uses:
- the **lamp dot** (8px disc, ring shadow) for "on" and in the primary button;
- **numbered markers** (30px ink disc, white numeral; lamp when active) for devices in drawings, plans and the hero legend;
- the **play button** (48px outlined circle) for the orbit scrubber;
- simple **chevrons and plus signs** built from two 1.2px strokes when a control needs one.

If a page seems to need an icon, use a word.

## Components

Actions: Button, Toggle, Segmented, Swatches, Range, TextField. Navigation: Navigation, Tabs, Footer. Hero: Hero, Hotspot, DeviceLegend, OrbitScrubber. Content: SectionHead, SystemCards, SpecList, StatGrid, RoomAccordion, ProjectCard, Article, Timeline, SectionBreak. Estimator: Estimator. Decision flow: Steps, PlanChoice, VisitPicker. Data: Breakdown, CoverageDrawing.

## Building with it

1. Load `tokens.css` (generated from `tokens.json`) and Inter Tight from Google Fonts (400, 500).
2. Load `components/bundle.css`, then `components/bundle.js`, which defines `window.Gargoyle`.
3. Write the markup shown in each component's preview and call `Gargoyle.mount(root)` once. Behaviour is attached by `data-g` attributes:
   - `data-g="select"`: one-of-many buttons (segmented, tabs, swatches, views). Fires `g:select` with `{value, button}`.
   - `data-g="devices"`: hotspots and legend rows linked by a shared `data-k`; fires `g:devices` on the scope with a map of every key to on or off.
   - `data-g="orbit"`: the scrubber; fires `g:orbit` with `{az}` in degrees.
   - `data-g="rooms"`: the room accordion. `data-shots` links the room scene, which follows the open row.
   - `data-g="nav"`: the header, which turns solid (veil and blur) once the page scrolls past 40px.
   - Range inputs with class `g-range` paint their fill automatically.
   - `data-g="offers"`: two `role="radio"` cards in a tray; the lift follows the choice. Fires `g:select`.
   - `.g-ruler` around a range input: drawn as ticks, ink before the handle and mist after.
   - `data-g="dates"`: the day picker. Fires `g:select` with an ISO date.
4. Helpers: `Gargoyle.indian(81972)` returns "81,972" (Indian grouping); `Gargoyle.tick(el, text)` sets a live figure so only its changed digits settle in; `Gargoyle.smooth(t)` is the smoothstep used for every 3D state change.
5. Every house comes from `scene/house-scene.js`, an ES module on `three@0.160.0`: `hero(section)` for the live header, `rooms(canvas, list)` for the RoomAccordion, `stills(items)` for ProjectCard pictures and `band(canvas, opts)` for the house at night. Each scene reads its page colour from the CSS background of the section it sits in, and switches to a night light rig in the dark theme.

The React rebuild should wrap these classes in components rather than restyle them; the CSS is the contract.

## Open questions for the founder

- **Typeface.** Approve Inter Tight in place of Anton and Playfair Display? If yes, the Brand Voice node in the Context Graph should get a proposed update to match.
- **Copy.** Every headline and paragraph in the previews is a draft for review, not approved brand copy.
- **Projects.** The three project cards are placeholders. Which installs can be shown, and may we name the architects?
- **Mobile menu.** The header below 980px is specified; the open menu panel is not yet designed.
- **Phased installs.** PlanChoice offers "In two phases". Does Gargoyle sell this way, and on what terms (price hold, any fee)? Until confirmed, the figures are samples.
- **Visit days.** VisitPicker assumes Monday to Saturday visits with a day's notice.
