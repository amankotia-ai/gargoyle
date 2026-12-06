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
- No parallax, no scroll-jacking, no pinned sections.

## Reduced motion

With `prefers-reduced-motion: reduce`:
- the hero does not autoplay or run the intro; the camera starts at 24°;
- device states in the 3D scene switch in .3s instead of 1.5s;
- every CSS transition and animation is off, so drawings, folds, crossfades and zooms change state at once;
- the accordion does not auto-advance.
bundle.css and bundle.js already handle the page side; the hero renderer must read the same query.
