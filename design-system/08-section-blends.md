# Seams and section breakers

How the 3D scene dissolves into the page above and below it, measured on the reference, and the section breakers Gargoyle builds from the same tricks. Section 07 has the engine values these rely on.

## The one rule

**The canvas never paints a background.** Wherever the scene has nothing to show, it is transparent, and wherever it fades, it fades to the exact CSS colour of the section it sits in. Nothing in the scene has its own sky colour, horizon colour or floor colour. So there is never an edge to hide: the page colour is the sky, the fog, the far lawn and the bottom of the frame at once.

In practice every scene takes one input from CSS, the section's background colour, and feeds it to four places: the fog, the backdrop ring, the billboard haze and the glass reflections.

## The top edge

The reference hero has no visible top to its picture. Four things make that so.

| | Mechanism | Value |
| --- | --- | --- |
| 1 | Transparent sky | The canvas clears to `(0, 0, 0, 0)` with premultiplied alpha. Where there is no geometry the page shows through, and so does the headline, which sits **behind** the canvas (`h1` at z-index 0, canvas at 1). The house turns in front of the words. |
| 2 | A backdrop matched to the page | The forest panorama is rescaled so its own sky equals the page colour (`texel * page / skyReference`), its top 40% is transparent and its treeline fades in over the next 14%. The treeline meets the transparent sky in the page colour itself, so the join is invisible. |
| 3 | A permanent haze | The panorama is always 30% mixed toward the page colour, and distant billboards fade toward it by `1 - exp(-distance * 0.005)`. The far forest reads as air, not as a picture. |
| 4 | Room for the headline | The lens shift (-0.17) drops the house into the lower part of the frame without tilting it, leaving the upper part empty for the `h1` (top 144 px, 112 px max size). |

Above it all, the navigation is transparent over the hero and only turns solid (page colour at 84%, 16 px backdrop blur, a 1 px line underneath) after 40 px of scroll.

## The bottom edge

The reference hero ends without a line: the lawn thins out into the next section, which continues on the same colour.

| | Mechanism | Value |
| --- | --- | --- |
| 1 | The far lawn becomes the page | Radial fog from the house: `smoothstep(40, 120, distance from the origin)`. The ground meets the backdrop in the page colour, so there is no horizon line. |
| 2 | A hand-tuned mask on the canvas | `mask-image: linear-gradient(to top, transparent 0, rgba(0,0,0,.05) 3%, rgba(0,0,0,.2) 6.5%, rgba(0,0,0,.55) 11%, rgba(0,0,0,.86) 15%, #000 19%)`. Over the bottom 19% of the hero the picture eases out on a slow-then-fast curve: almost nothing is lost until 11%, then it goes quickly. A linear fade looks muddy by comparison. |
| 3 | UI on the fade | The hero foot (one paragraph, the orbit scrubber, the button) sits 36 px from the bottom, inside the faded band, so it reads as the start of the next section rather than a caption on a picture. |
| 4 | Same colour below | The next section has **no background of its own**. The body colour carries straight through, so where the mask reaches zero there is nothing to meet. |

The hero is `clamp(720px, 100svh, 960px)` tall with `overflow: hidden`; the canvas fills it absolutely.

## The other seams on the reference page

| Seam | What happens |
| --- | --- |
| Hero into the range | Soft: the masked fade above, same colour both sides. |
| Range into configurator | Hard: page `#E8E8E4` to paper `#F3F3F0`, no gradient. Sections alternate on a step, 168 px padding top and bottom. |
| Inside the configurator | The 3D wall stands on the section itself: the engine's page colour is set to paper, the floor is a shadow catcher (page colour times light and shadow, no texture) and the radial fog runs 11 to 26 m. There is no floor edge, only the shadow. |
| Performance | The cross-section drawing rises out of the section: `mask-image: linear-gradient(to bottom, transparent, #000 15%)`. It is sticky at 112 px while the stats scroll past. |
| Room shots | The picture bleeds off the right edge (`margin-right: -40px`) on the page colour, crossfading 0.9 s with a 1.04 to 1 settle over 1.6 s. |
| Into the footer | Hard: to ink `#191A18`. |

So the reference uses only two kinds of seam: a **hard step** between flat sections, and a **soft dissolve** wherever a drawing or a scene crosses a section edge. Nothing in between, no drop shadows, no dividing lines across the full width.

## Gargoyle's seams

Gargoyle keeps the two kinds and maps them to its tokens.

| Reference | Gargoyle |
| --- | --- |
| Page `#E8E8E4` | `stone` |
| Paper `#F3F3F0` | `cream` |
| Ink footer `#191A18` | `ink`, the Night footer |

- Flat sections alternate `stone` and `cream` on a hard step.
- Every scene, drawing or picture that crosses a section edge dissolves into the colour of the section it is in, read from CSS at runtime (`getComputedStyle(section).backgroundColor`), never hard-coded. Change the theme and the fog changes with it.
- Three utilities carry the CSS half: `.g-fade-b` (the six-stop mask above, bottom 19%), `.g-fade-t` (transparent to solid over the top 15%) and `.g-fade-tb` (both edges in one mask, since an element takes only one). All three are in the bundle.

## Section breakers

The same tricks, used on purpose between sections. Each one is a Three.js scene from the shared house kit, so no photograph is ever needed.

### 1. Horizon band (removed)

A strip of forest and lawn between two sections, with no house. The founder removed it on 6 December 2026: it read as a stray strip of landscape, not as part of the house. Sections now meet on the hard `stone` to `cream` step. Don't bring it back. The number stays so breakers 2 to 4 keep theirs.

### 2. Ground on the section

For a single device or detail inside a section (the lock on a door, a camera on a corner, a switch on a wall): the configurator's method. The scene's floor is a shadow catcher in the section's colour, fogged out radially at a few metres, so the object stands on the section with only its shadow. No box, no card, no floor edge.

### 3. Rising drawing

Any drawing that enters from the top of a section fades in over its first 15% (`.g-fade-t`), as the reference's cross-section does. The CoverageDrawing uses it.

### 4. The house at night

The last breaker before the Night footer: the hero house again, from the opposite side, at dusk with every system on, its fog colour `ink` and its bottom masked with `.g-fade-b`. The lit house dissolves into the dark footer. It ends the page on the idea the hero started: the house, turned on.

## What not to do

- Never give a scene its own background colour, gradient or vignette. If an edge shows, the fog or the page colour is wrong.
- Never hard-code the fog colour. Read it from the section, so the light and dark themes both work.
- Never put a hairline or a shadow under a scene to separate it from the next section. The fade is the separator.
- Never use a linear mask for the bottom fade. Use the six stops.
