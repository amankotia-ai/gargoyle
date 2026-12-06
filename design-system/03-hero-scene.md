# The hero scene

The spec for rebuilding the reference's immersive 3D header in Three.js, as the Gargoyle Hill House. The reference draws its villa with a hand-written WebGL2 engine; every value below was read from that engine and translated to Three.js terms. Where Gargoyle departs from the reference, it says so.

The shared house kit, `scene/house-scene.js`, is that rebuild, and every picture of a home on the site comes from it. Section 07 has the exact engine values the kit ports; section 08 covers how the canvas meets the sections above and below it, and the section breakers.

## What the visitor sees

A two-storey white villa on a lawn with a pool, ringed by birch and spruce, seen from slightly below eye level, slowly turning in front of the headline: the h1 sits behind the transparent canvas, so as the house turns it passes across the words. The page colour rises behind it as mist, so the house floats on stone with no visible horizon. Five numbered hotspots sit on the house. Clicking one switches that system on: the living room glows, the bedroom shade drops, the front door unlocks and swings, the cameras light their lens ring, the garden path lights come up. The device legend at the right lists the same five, and the orbit scrubber at the bottom shows the angle and pauses the turn.

The site's home page runs the quiet version of this hero (6 December 2026): the h1, one line and the button under it, with no hotspots, legend or scrubber, and the house set lower in the frame. `hero(section)` reads whatever it finds, so the same kit drives both. Without a `[data-g="orbit"]` element the house plays its intro turn and then holds still, draggable; the systems marked `.on` with a hidden `[data-k]` element start switched on; a `data-sy` attribute on the section replaces the view's vertical offset (`HERO_VIEW.sy`, -0.17 by default; more negative sits the house lower).

## Stack

- `three` pinned to an exact version (`three@0.160.0` in the house kit), imported dynamically after first paint so it never blocks the page.
- No model files and no GLTF. The house is built in code from boxes and quads (see Model), and every texture (lawn, oak, backdrop hills, birch, broadleaf, spruce, ornamental grass, tea bush) is painted in code at load. No photographs anywhere.
- The reference's shaders are ported as `RawShaderMaterial` and draw four passes: sky-visibility depth, sun shadow, pool reflection, main. No post-processing. The look comes from lighting, the runtime sky-visibility occlusion, fog and one tone curve.
- A React wrapper (`<HillHouse />`) owns the canvas, the HTML hotspot layer and the events below. The rest of the page talks to it only through those events.

## Renderer

| Setting | Value | Note |
| --- | --- | --- |
| Antialias | on | |
| Pixel ratio | `min(devicePixelRatio, 2)`; 1 on low-power devices | The reference drops to 1 in its "soft" mode. |
| Output colour space | sRGB | |
| Tone mapping | exponential, exposure 1.72 | `color = 1 - exp(-color * 1.72)`, applied by hand in the ported shaders, as in the reference. Not ACES: ACES shifts the warm plaster toward yellow. |
| Canvas | transparent: `alpha: true`, `premultipliedAlpha: true`, `setClearColor(0x000000, 0)` | As in the reference. The page's `stone` shows through wherever there is no geometry, so the h1 (z-index 0, behind the canvas) shows in the sky and the house passes in front of it. Fog is in the page colour, so distant geometry dissolves into the page rather than into a painted background. |
| Shadow map | 2048 depth pass (1024 on mobile) | The kit ports the reference's 16-tap filter rather than using Three's shadow maps. |
| Shadow updates | the shadow pass is redrawn only while a device is moving | The sun never moves, so shadows are static between state changes. |

## Camera

| Setting | Value |
| --- | --- |
| Type | `PerspectiveCamera`, vertical fov 30°, near 0.4, far 700 |
| Orbit target | the house's centre at first-floor height. Reference: `(-2.9, 3.1, 1.5)` for its villa; recompute for the Hill House so the hotspots land in the same screen zones. |
| Radius | `38 * max(1, 1.45 / aspect)`: on narrow screens the camera backs away so the whole house stays in frame. |
| Eye height | y 4.3, absolute (1.2 above the reference target's y of 3.1). It is a fixed height, not target y + 4.3. |
| Lens shift | vertical, -0.17: the projection is pre-multiplied by a translation of -0.17 in clip-space y, as in the reference (section 07). It drops the house into the lower half of the frame, leaving sky for the h1, without tilting verticals. |
| Start azimuth | 58°, easing to 24° on load: `az += (target - az) * min(1, dt * 3)` |
| Autoplay | +4° per second |
| Drag | 0.2° per pixel, horizontal only, no inertia |
| Pause | 3.5s after any input; 5s while the pointer is on a hotspot |
| Pitch | fixed. The visitor can turn the house, never tilt or zoom it. |

## Light

| Light | Value |
| --- | --- |
| Sun | `DirectionalLight` from direction `normalize(-0.5, 0.6, 0.6)`, positioned 90 units from the target along it. Linear colour (1.75, 1.66, 1.5): intensity 1.75, colour (1, 0.949, 0.857). Casts shadows; shadow camera orthographic, near 20, far 170, extent sized to the house plus terrace. |
| Sky and ground | `HemisphereLight`, sky (0.75, 0.79, 0.85), ground (0.42, 0.42, 0.38). |
| Ambient occlusion | Sky visibility, at runtime, as in the reference: a top-down depth pass (1024 px, orthographic, from 70 units above), sampled with 8 taps per pixel, darkens surfaces the sky cannot see. Nothing is baked. Section 07 has the tap pattern and bias. |
| Lamp light | Lit windows and garden lights use emissive `scene-glow` (#ffd49a). Light pools on the floor and ground are additive planes with a soft radial falloff, not real point lights (cheap, and they never alias). |

## Fog and the mist edge

- Radial fog, as in the reference: `fog = max(1 - exp(-d * 0.0015), smoothstep(40, 120, length(p.xz)))`, where `d` is the distance to the camera and `length(p.xz)` is the distance of the point from the origin in plan. It is mixed in after tone mapping, toward the CSS page colour of the section. Not `THREE.Fog`: stock fog is camera-based near and far, and leaves a horizon line on the lawn.
- Planting is camera-facing billboards (birch, broadleaf, spruce, ornamental grass), painted in code and desaturated, fading toward the page colour with distance, so the fog swallows the far ones first.
- The canvas fades to nothing at the bottom with a CSS mask, exactly the reference's stops:
  `mask-image: linear-gradient(to top, transparent 0, rgba(0,0,0,.05) 3%, rgba(0,0,0,.2) 6.5%, rgba(0,0,0,.55) 11%, rgba(0,0,0,.86) 15%, #000 19%)`.
  The hero's foot (legend, scrubber, call to action) sits on that fade.

## Materials

The kit uses the reference's shaders, not Three's stock materials. Each surface is a material id in one shared program; section 07 has every recipe.

| Surface | Token | In the kit |
| --- | --- | --- |
| Plaster walls | `scene-plaster` #f1f0eb | Material 0: vertex colour with a faint noise variation. Shading in corners comes from the sky-visibility pass, not a map. |
| Concrete slabs and steps | `scene-concrete` #c2c0b9 | Material 2: noise variation. |
| Terrace paving | `scene-paving` #d2d0c9 | Material 2, with 1.2 m paving joints on top faces. |
| Window frames, rails | `scene-frame` #2a2b29 | Material 3: plain colour with a Blinn-Phong highlight. |
| Glass | `scene-glass` #9eb3ad | The reference's glass program: tint at 10% body opacity under a fresnel term (0.09 facing, 1 grazing), reflecting the backdrop ring. Lit rooms add an additive `scene-glow` behind the glass. |
| Ground bounce | `scene-ground` #6b6b61 | The hemisphere light's ground colour. The lawn itself is material 4, on the painted grass texture. |
| Sky (light only) | `scene-sky` #bfc9d9 | The hemisphere light's sky colour, never visible directly. |

Static geometry is baked into shared buffers (opaque surfaces in one, glass in another), as in the reference; only moving parts are meshes of their own.

## Model

Built in code, not in a 3D package: the reference's geometry builder writes boxes and quads straight into vertex buffers (section 07 has the format and the villa's dimensions). No GLTF or other mesh file is loaded, and nothing is baked.

- **Moving parts** (door and window leaves, shades) are small meshes of their own with a model matrix. Everything else is baked into the static buffers.
- **Hotspot anchors** are a point on the surface and an outward normal per device, in the kit's `DEVICES` export.
- **Textures** are painted in code at load. No photographs.
- **Scale**: 1 unit = 1 metre. Ground-floor level at y = 0.
- **Budget**: under 60k triangles.

## The five devices

| # | Hotspot | Model change, over 1.5s smoothstep (`Gargoyle.smooth`) |
| --- | --- | --- |
| 1 | Living room lights (T2) | Warm glow through the living-room glass; light strips on the ceiling come on. |
| 2 | Bedroom shades (E1) | Fabric panels lower behind the upper-floor tilt windows: the fabric scales on y from 0.12 to 1 from its top edge. |
| 3 | Front door (U100) | The oak pivot door swings open (1.42 rad, the reference's pivot value), a porch downlight comes on and a pool of light falls on the step. |
| 4 | Cameras (G5 Pro) | Lens rings light, and a faint additive view cone shows what each camera covers. |
| 5 | Garden lights (T1) | Path bollards light up, with pools of light on the lawn. |

State is a number per device from 0 to 1, eased toward its target each frame. Two devices (1 and 4) start on, as in the reference, so the house looks lived in before anyone touches it.

## Hotspots (HTML over the canvas)

- Each frame, project every device anchor (`DEVICES` in the kit) to screen. Compute `facing = dot(anchorNormal, normalize(cameraPos - anchorPos))`.
- Hide the hotspot (fade over `--dur-base`) when `facing < 0.14` or its point is outside the safe area: 24px from the sides, 96px from the top, 130px from the bottom.
- Hotspot markup and states are the Hotspot component. Its legend row and its hotspot share a `data-k` key; `Gargoyle.mount` keeps them in sync and fires `g:devices`.

## Events

| Event | Detail | Who listens |
| --- | --- | --- |
| `g:devices` | a map of every device key to true or false, fired on the devices scope | The scene eases each device toward its new state. |
| `g:orbit` | `{az}`, degrees | The scene sets its azimuth. While autoplay runs, the scene drives the scrubber's knob and angle label so both stay in step. |
| `hillhouse:ready` | none | The page fades the canvas in (`--dur-scene`) and removes the poster. |

## Loading, fallback and performance

- **Poster first.** The hero may ship with a poster: a still of the exact first frame (24°, devices 1 and 4 on) captured from the same Three.js scene, never a photograph, as an `<img fetchpriority="high">`. It is the LCP element. The canvas fades in over it when the first frame is drawn.
- **Lazy engine.** Import the house kit (and with it `three`) after `load`, or on first interaction, whichever is sooner.
- **Pause when unseen.** Stop the loop when the hero leaves the viewport (IntersectionObserver) or the tab is hidden.
- **Reduced motion.** No intro, no autoplay; device states switch in 0.3s.
- **No WebGL.** The `no3d` class on `<html>` hides the canvas, legend, scrubber and hotspots; the headline, foot copy and button stay, over the poster still if there is one. The CoverageDrawing (the same house in isometric, with the same five devices) carries the story further down the page.
- **Targets.** Hero interactive under 3s on a mid-range Android phone on 4G; main-thread long tasks under 100ms during load.

## Gargoyle departures from the reference

- The house keeps the reference's arrangement (a flat-site villa with a pool) but every surface, tree, texture and the backdrop are Gargoyle's own, painted in code. The five systems and their animations are new.
- Devices replace doors and windows as the five systems. Door and shade motions reuse the reference's pivot and slide maths.
- Glow and light pools are added; the reference has no light sources other than the sun.
- A poster still captured from the Three.js scene and a no-WebGL path are added; the reference shows nothing until WebGL is ready.
- A night light rig: in the dark theme the same scene is lit for night.
