# Motion

Things move on the site the way they move in the house: a light fades up, a shade glides, a door swings. Nothing bounces, nothing spins, nothing slides in from off-screen to get attention.

## Durations and easings

These live in `components/bundle.css` as custom properties (the token file has no motion family).

| Variable | Value | Use |
| --- | --- | --- |
| `--dur-quick` | .3s | Colour and fill changes: buttons, toggles, markers. |
| `--dur-base` | .35s | Underline growth, hotspot fade, a dot appearing. |
| `--dur-reveal` | .4s | A hotspot label opening. |
| `--dur-fold` | .6s | Accordion open and close. |
| `--dur-scene` | .7s | The 3D canvas fading in once its first frame is drawn. |
| `--dur-draw` | .9s | A line drawing changing state; image crossfades. |
| `--dur-drift` | 1.4s | Picture hover zoom (scale 1.035). |
| `--dur-state` | 1.5s | A device changing state in the 3D scene (driven in JS with smoothstep). |
| `--dur-digit` | .19s | A changed digit settling into a live figure. |
| `--dur-lift` | .38s | The lift sliding to a new choice in the decision flow. |

| Easing | Curve | Use |
| --- | --- | --- |
| `--ease-swift` | cubic-bezier(.6, 0, .2, 1) | Reveals: labels, folds. |
| `--ease-draw` | cubic-bezier(.65, 0, .2, 1) | Line drawings moving. |
| `--ease-settle` | cubic-bezier(.2, .6, .2, 1) | Pictures settling after a crossfade or zoom. |
| `--ease-lift` | cubic-bezier(.22, .8, .2, 1) | The lift, the day picker sliding a week, digits settling. Fast out, long soft landing. |
| smoothstep | t * t * (3 - 2t) | 3D device states, camera intro. `Gargoyle.smooth(t)`. |

## The hero's motion

- **Intro**: the camera eases from 58° to 24° of azimuth while the canvas fades in (`--dur-scene`). Easing per frame: `az += (target - az) * min(1, dt * 3)`.
- **Autoplay** (only when the hero has an orbit scrubber): the house turns at 4° per second. It pauses for 3.5s after any input and for 5s while the pointer rests on a hotspot. The site's home hero has no scrubber, so after the intro the house holds still: nothing on the page moves without a pause control.
- **Drag**: 0.2° per pixel, horizontal only. Releasing does not fling.
- **Device states**: 1.5s smoothstep from off to on. Lights fade their emissive and their pool together; shades travel; the front door swings on its pivot; the camera cones and garden pools fade up.
- **Hotspots** hide (`--dur-base` fade) when their surface faces away (facing < .14) or when their projected point leaves the safe area (24px sides, 96px top, 130px bottom).

## The home page story's motion

The home page is the one place the house stays on screen while the page scrolls (`src/site/home/Story.tsx`, `storyline.ts`, `story()` in the scene kit). The stage sticks to the viewport and the chapters scroll over it; the house is shown once on the page, as one scene.

- **Holds and flights.** Each chapter has a hold: the stretch of scroll while it fills the screen, from its top a tenth of a screen below the top of the window to its bottom a tenth above the bottom. During a hold the camera rests and drifts a few degrees (`drift`), so the words can be read. Between holds the camera flies to the next shot, smoothstepped over the scroll between them, and the words and their wash fade out so the flight is seen edge to edge. Scroll is smoothed with a short time constant so wheel steps become one glide; the page itself still scrolls natively (no scroll-jacking). A link that jumps down the page (`jump`) is a cut, not a flight through every chapter on the way.
- **Shots** live in `SHOTS` in the scene kit, one per chapter, as an orbit (target, azimuth, radius, height, fov) plus a lens shift that puts the house beside the words on a wide screen and above them on a phone. A flight can bend through points (`via`), which is how the camera walks in through the front door; on such a flight it looks where it is going (`walk`).
- **Beats.** A room's hold is split into beats, one per device: the camera moves to the device, rests, and the device does its work as the scroll passes (the door opens, the curtains draw, the lights come up). In a beat the lens opens (depth of field) so the product is sharp and the room behind it soft; while the camera travels between beats the lens is stopped down. A beat that looks down into a room opens the cut-away ahead of the camera, so it never rises through a floor that is still there.
- **Time of day.** Each chapter is set at a moment from noon (0) to night (1): hero 0, systems .12, entrance .38, living room .62, bedroom .86, garden .92, the steps 1, proof .93, journal .97, the plan 1. Sun, sky, ground and window glow follow it in the scene; the page sky follows it in CSS as a gradient from overhead (`--sky`) to the horizon (`--sky2`), warm at golden hour and ending on the Night stone so the footer follows without a seam. The nav turns dark once the sky does. After dusk the stars come out and lamp light gains a soft glow (bloom), held back when much of the frame is already bright.
- **Focus.** The surroundings dissolve (`env`) to a studio floor and the house can turn to a white model (`clay`) when the point is the house itself (systems, the plan). The roof lifts away as a cutaway (`cut`) for the plan and the steps, and comes back for proof. On the last chapter the surroundings dissolve across the hold (`fade`) so the house ends on the footer's own ground.
- **Systems.** In the systems chapter the five systems take turns every 2.8s, each lighting on the house with its label. The turn stops while the pointer or focus is on a system, which then shows instead, and the camera leans a little toward it (`lean`).
- **Chapter words** are kept to a title, one line and the device names. The device in view is marked with the lamp dot and shows its one line; the others wait at half strength. There is no progress rail and no clock: the sky is the clock.
- **Labels** pinned to the house fade like hotspots (facing < .12, or outside the safe area). Words that would run off the right edge sit left of their point, and a label that would cover an earlier one stays hidden, so on a phone the later ones give way.
- **The wash** behind the words is the sky's own colour, deepened around dusk so slate text keeps its contrast. It runs from the left on a wide screen and from the bottom on a phone, and clears by the middle of the frame so the house is seen through clean air.

### What keeps it smooth

- **Depth first.** The buildings are drawn once as depth alone, then lit, so a furnished room seen through its own walls is shaded once per pixel and not once per surface.
- **One draw for the planting.** Every tree, grass clump and pot plant shares one sprite sheet and one mesh, sorted far to near when the camera moves.
- **Nothing compiles mid-scroll.** Right after the first frame every program is compiled in the background and one unseen frame is drawn through the lens, the glow and the cut-away (`warm`, `prime`).
- **Resolution follows the screen.** A frame is timed only while the picture is at rest. A 120 Hz screen may give up to a fifth of its pixels to hold 120 frames a second; otherwise the picture stays at full resolution for 60. It never drops because the browser is pacing frames (a background tab, low power).
- **Idle is idle.** With nothing moving the scene redraws only for the pool's ripple (when the pool is in view) and the stars.

## The decision flow's motion

From the offer reference. Everything here answers the visitor's hand, so it is quicker than the rest of the site.

- **The lift** slides from one choice to the other (`--dur-lift`, `--ease-lift`). The cards themselves never move.
- **Digits settle.** When a figure changes, only the digits that changed move: they rise into place when the number goes up and drop into place when it goes down (`Gargoyle.tick`). Figures never count up from zero.
- **The ruler** follows the handle with exponential smoothing (time constant 34ms). While the handle is held, the ticks near it rise by up to 9px in a bell curve and sink back when released (40ms to rise, 76ms to settle).
- **The radio tick** draws itself (stroke offset, .23s after a .06s pause) when a plan is chosen and erases quickly (.16s) when it is not.
- **The day picker** slides a week at a time (.39s) and the lift follows the chosen day (.32s).

## Scroll

- The header stays put. Past 40px of scroll it gains the `veil` ground, a 16px backdrop blur and a hairline, so text never sits on the 3D scene unprotected.
- Sections do not animate in on scroll. Content is simply there. The one exception is the RoomAccordion, which starts auto-advancing when 40% of it is in view.
- No parallax, no scroll-jacking, no pinned sections, with one exception: the home page story, where the house's stage stays pinned behind the chapters (above). The words themselves never move except by scrolling.

## Reduced motion

With `prefers-reduced-motion: reduce`:
- the hero does not autoplay or run the intro; the camera starts at 24°;
- device states in the 3D scene switch in .3s instead of 1.5s;
- every CSS transition and animation is off, so drawings, folds, crossfades and zooms change state at once;
- the accordion does not auto-advance;
- the home page story does not fly: the camera cuts from one chapter's shot to the next halfway between their holds, there is no intro turn and the systems do not take turns.
bundle.css and bundle.js already handle the page side; the hero renderer must read the same query.
