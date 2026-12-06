# Hero

The immersive header: a live Three.js house the visitor can turn and switch on, under a 112px headline, with the device legend, numbered hotspots, the orbit scrubber and the estimator call to action layered on top.

The scene is `hero(section)` from the shared house kit, `scene/house-scene.js`, and the preview runs it live. Sections 07 and 08 of the brand book are the spec: 07 for the engine values, 08 for how the canvas meets the sections around it. Section 03 says how Gargoyle uses it.

## Layers (bottom to top)
| z | Layer | Position |
|---|---|---|
| 0 | `h1.g-display` "Turn the house on." | left `--margin`, top `space-144`, nowrap. The house passes in front of it. |
| `z-scene` (1) | `canvas.g-hero__scene`, transparent | inset 0. Bottom 19% masked to transparent so the ground melts into stone. Fades in over `--dur-scene` when the first frame is drawn (`.ready`). |
| `z-hotspots` (2) | `.g-hero__hs` | inset 0, pointer-events none except the pills |
| `z-overlay` (3) | `.g-legend` | right `--margin`, top `space-132` |
| `z-overlay` (3) | `.g-hero__foot` | 12-col grid, bottom `space-36`: copy cols 1 to 4, orbit 5 to 9, button 10 to 12 |

Height: `clamp(720px, 100svh, 960px)`, overflow hidden, ground `stone`.

## Copy (draft, for founder approval)
- h1: "Turn the house on."
- Legend title: "Five systems on the Hill House"
- Foot: "The Hill House is a full-scale 3D home wired with one Gargoyle system. Turn it, switch anything on, then price your own home room by room."
- Button: "Estimate your home" (the estimator is the site's strongest conversion asset, so the hero leads to it; the nav button covers consultations).

## The five devices
| # | Legend row | Code | On state in the scene |
|---|---|---|---|
| 01 | Living room lights | T2 | Warm glow through the living-room glass; light strips on the ceiling come on |
| 02 | Bedroom shades | E1 | Fabric panels lower behind the upper-floor tilt windows |
| 03 | Front door | U100 | The oak pivot door swings open, a porch downlight comes on and a pool of light falls on the step |
| 04 | Cameras | G5 Pro | Lens rings light, and a faint view cone shows what each camera covers |
| 05 | Garden lights | T1 | Path bollards light up, with pools of light on the lawn |

Initial state: 01 and 04 on, the rest off, so the house looks lived-in but leaves things to try.

## Behaviour
- Device changes take `--dur-state` (1.5s) with smoothstep easing; shadows re-render while anything moves.
- Switching a device whose side faces away turns the house toward it.
- Hotspot pills follow 3D anchors on the house and hide when their side faces away or they leave the safe area (24px from the sides, 96px from the top, 130px from the bottom).
- Drag the canvas to turn (0.2 degrees per px). Auto-rotate 4 degrees/s. Pauses: 3.5s after input, 5s on hover.
- Render only while the hero is visible (IntersectionObserver) and only when something changed, except while rotating.
- Colour: the scene reads its page colour from the CSS background of the hero, so fog, backdrop and haze always match the section. In the dark theme (`[data-theme="dark"]`) it switches to a night light rig.
- Fallback: no WebGL2, or the scene fails to start, adds `.no3d` to `<html>`: the canvas, legend, orbit and hotspots hide; the headline, foot copy and button stay. A poster still captured from the same Three.js scene may be shown in the canvas's place, never a photograph.
- Below 980px: legend hidden, foot copy full width above the orbit, hero button hidden (the nav button remains).

## Quiet variant (the site's home page)
- Head block only: h1, then the line (`g-lead`, max 36ch), then the button under it, left-aligned, 28px apart, all over the sky. The line and button sit at `z-overlay` so they always read and click.
- No hotspots, legend, orbit scrubber or foot. Without an orbit element the house plays its intro turn and holds still; dragging still turns it.
- `data-sy` on the section moves the house in the frame (the home page uses `-0.3`, lower than the default `-0.17`) so the roof clears the button.
- The canvas mask also fades the top of the scene (clear to 24%, solid from 46%), so treetops turn to mist behind the words and the slate half of the line still reads.

## Accessibility
- The canvas is `aria-hidden`; everything it shows is also reachable through the legend rows, which are real buttons with `aria-pressed`.
- The orbit track is a `role="slider"` with arrow-key support.
- Reduced motion: no auto-rotate, no ping, device changes cut instead of animate.
