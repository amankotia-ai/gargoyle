# Reference audit

What this system took from each of its three references, what it changed, and why. Nothing from the references' brands, names, photographs or copy is used; only structure, measurements and technique.

| | Reference | What it is | What it gave Gargoyle |
| --- | --- | --- | --- |
| A | 3D villa page | A window and door maker's single-page site: a turnable 3D villa with five product hotspots, long product sections on warm stone, a configurator. | The page: grid, type scale, colour ground, rules, line drawings, the hero and its numbers, the estimator layout. |
| B | Offer checkout step | One step of a home-selling checkout: two payout offers side by side, a ruler to split cash now and later, a ledger, a close-date picker. | The decision flow: trays, the lifted choice, the radio tick, the money figure, the ruler, the ledger, the later note, tooltips, steps and the day picker. |
| C | Architecture competition deck | A four-slide proposal for a timber library: cover, site axonometric with daylight section, reading hall, carbon and timeline. | Drawings and data: the isometric drawing built from code, figure captions with IDs and keys, the slatted share bar, value-over-label metrics, the timeline rail, and a cool accent for information. |

## From A, kept as found

| Area | Reference value | In this system |
| --- | --- | --- |
| Typeface | Inter Tight (Google Fonts), weights 400 and 500 in use | Same. |
| Ground and ink | Stone page, near-black ink, cream raised surface | `stone`, `ink`, `cream` (values tuned within a few points). |
| Grid | 12 columns, 24px gutter, 40px margin, 168px between sections | Same. |
| Type scale | 112px display at .95 leading and -0.045em, 24px heading and lead, 15px body, 13px labels | Same sizes and tracking. |
| Rules | 1px ink for group tops, hairlines between rows, no shadows on content | Same. |
| Pills and discs | Pill buttons, 30px numbered markers, 8px dots, 30 x 16 toggles | Same. |
| Hero | Turnable 3D house, five hotspots, a legend of five rows, an orbit scrubber with play and pause | Same structure, rebuilt in Three.js as the shared house kit (sections 03 and 07). |
| Camera and motion | fov 30, radius 38, 4°/s autoplay, 0.2°/px drag, 1.5s smoothstep states, hotspot culling | Same numbers. |
| Bottom mask | Six-stop gradient fading the canvas into the page | Same stops. |
| Line drawings | 1.2px non-scaling strokes, glass wash, dashed moving parts, a drawing that acts out the product on hover | Same technique; the drawings are new (lights, shades, AC, lock, camera). |
| Configurator | Category tabs, a stage, four params, a running sheet with tabs, total and add button | Kept as the Estimator layout. |

## From B, adapted

| Area | Reference | Gargoyle | Why |
| --- | --- | --- | --- |
| Surfaces | White page, grey tray, white lifted card | `stone` page, `cream` tray, `paper` lifted card | Same three-step lightness ladder in Gargoyle's warm tones. |
| Lift shadow | Four-layer soft shadow | `shadow-lift`, same layers in ink | It is the system's only elevation, so it means "chosen". |
| Accent | Blue for the held-back amount | `mist` for the later phase | Gargoyle has no blue; mist is the hills' grey-blue and also carries data in drawings. |
| Radio | Ink disc, white tick drawn in | Ink disc, lamp tick drawn in | Lamp marks the choice, as everywhere. |
| Money figure | 72px at weight 350, small raised currency | `amount`, same, with ₹ | Indian grouping and ₹ instead of $. |
| Ruler | Ticks split now and later, rising near the handle | Same maths | The most physical control in either reference; it makes "how much now" feel adjustable rather than fixed. |
| Ledger | Fee rate in a pill, deductions to a net | GST and installation rates in pills, additions to a total | Gargoyle's figures add up rather than down. |
| Primary button | Dark gradient block | Flat ink block with the lamp dot | No gradients in this system. |
| Day picker | Weekdays, two weeks in view | Monday to Saturday (to be confirmed), two weeks in view | Saturday visits suit working homeowners (an assumption to confirm). |

## From C, adapted

| Area | Reference | Gargoyle | Why |
| --- | --- | --- | --- |
| Accent | Slate blue #3d607c for figure IDs, data and the final milestone | `mist` #3d607c for figure IDs and data; the final milestone is lamp | Same value. "Lived in" is the end of Gargoyle's process, so it lights up. |
| Axonometric | A site massing drawn in code with an oblique projection, blue strokes | True isometric house in code, ink edges, page-tone faces | Gargoyle's drawings stay ink; colour is for data only. |
| Daylight cones | Pale blue wedges in a section | Mist-tint wedges for camera reach, lamp pools for light | The same idea: show what reaches where. |
| Share bar | 100 slats, proposal share in accent, avoided share pale | 100 slats, three shares of an installed price | A true fact for every estimate, from Gargoyle's own pricing. |
| Metrics | Value above its label, under a hairline | Same | |
| Timeline | A rail with four dated milestones | A rail with four process steps, no dates until confirmed | |
| Container-query type | Slide type in `cqw` units | Not used on the site; noted for a future proposal deck | The site uses one breakpoint. A client proposal deck could reuse the deck format. |

## Changed for every reference

| Area | References | Gargoyle | Why |
| --- | --- | --- | --- |
| Secondary text | A: #767772 | `slate` #63625c | A's grey is 3.67:1 on stone and fails WCAG AA for body text. |
| Signal colour | Each has its own accent | `lamp` means only "on" | Gargoyle sells light and state. |
| Focus | A: none visible | `shadow-focus` on every control | Keyboard access. B's 2px ring is the model. |
| Footer | A: light | Night theme with a house elevation that lights up | Ends the page on the hero's idea. |

## Added, in none of the references

- `title` and `prose` text styles and the Article layout for the journal.
- A Night theme scoped to one section.
- Room accordion with auto-advance, project cards, and a stat grid limited to provable claims.
- A poster still captured from the Three.js scene and a no-WebGL path for the hero, and a performance budget.
- One house kit for every picture of a home (hero, room scene, project stills, section breakers), with every texture painted in code, graded fog for the breakers (section 08) and a night light rig for the dark theme.
- `error` colour and text field validation.
