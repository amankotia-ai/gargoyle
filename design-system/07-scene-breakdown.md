# The reference scene, taken apart

Everything needed to rebuild the 3D villa reference one to one, read from the code it ships. Section 03 says how Gargoyle uses it; this section is the source of truth for how it works. Section 08 covers how the scene meets the sections above and below it.

## Evidence

| What | How it was read |
| --- | --- |
| The six inline scripts | REA `inspect_web_page` on the live page (evidence `ev_1d26dc0e`). Their SHA-256 digests match the copies analysed line by line: `3be23ca2` (math and shaders), `edd6d632` (renderer), `09f42d8d` (model), `8dad8cb0` (page controller). The other two are the host's asset rewriter, not part of the design. |
| Texture sizes and colours | Loaded in the browser and measured (size, share of transparent pixels, mean colour, mean of the top rows). |
| Section stack and seams | Computed styles and positions of every section, measured at 1222 x 1054 on an Apple GPU, plus screenshots at each seam. |

Everything below is observed in that code unless it says "inferred".

## Architecture

There is no Three.js in the reference. It is a hand-written WebGL2 engine in four parts:

| Part | Size | What it holds |
| --- | --- | --- |
| Math and shaders | 9.6 KB | A column-major 4 x 4 matrix library (`ident`, `mul`, `trans`, `scale`, `rotY`, `rotX`, `persp`, `ortho`, `look`, `tp`), a geometry builder (`Geo`) and six shader programs as strings. |
| Renderer | 14.3 KB | `Engine`: context, programs, depth targets, reflection target, textures, the backdrop ring, billboards and the frame. |
| Model | 11.5 KB | `buildVilla` (the hero house) and `buildBay` (the configurator wall), both made of boxes and quads. |
| Page | 18.2 KB | Camera, intro, orbit, hotspots, legend, scrubber, the configurator and the room shots. |

The whole scene is code plus seven PNG textures. No mesh files.

**Rebuilding in Three.js, one to one:** keep the geometry builder and port each shader as a `RawShaderMaterial` (GLSL 3). Feed every material the engine's own view-projection matrix (`uVP`) rather than Three's camera, so the lens shift and every pass match exactly. Three supplies the context, render targets, depth textures (`compareFunction = LessEqualCompare` for the shadow samplers), blending and sorting. Turn off `ColorManagement` and set `flipY = false` on every texture: the shaders linearise and tone-map by hand, and all UV maths assumes row 0 is the top of the image.

## Context and canvas

| Setting | Value |
| --- | --- |
| Context | `webgl2`, `alpha: true`, `antialias: true`, `premultipliedAlpha: true`, `preserveDrawingBuffer: true` |
| Clear | `(0, 0, 0, 0)` before every frame. The canvas never paints a background. |
| Pixel ratio | `min(devicePixelRatio, 2)`; 1 on software renderers |
| Software renderer test | `WEBGL_debug_renderer_info` matching `swiftshader`, `llvmpipe` or `software`. On those: pixel ratio 1, no intro, no autoplay, render only on demand. |
| Face culling | Off for every pass |
| Depth | `LEQUAL` |
| Failure | Any exception creating the engine, or any texture failing to load, adds `no3d` to `<html>` |

## Vertex format

Ten floats per vertex, interleaved, 40-byte stride: position (3), normal (3), colour (3, sRGB 0 to 1), material id (1). `Geo.box(x0, y0, z0, x1, y1, z1, colour, mat)` writes six quads with axis normals; `Geo.quad` writes two triangles. A transform set on `g.m` is baked into the vertices as they are written (normals by the same 3 x 3, unnormalised). Every static surface ends up in one buffer, all glass in another.

## The frame, in order

| Pass | Target | Draws | When |
| --- | --- | --- | --- |
| 1. Sky visibility | 1024 x 1024 depth | Static geometry, orthographic from 70 units straight above the scene centre, extent plus or minus `ext` (30), near 1, far 80 | Once, and after the model changes |
| 2. Sun shadow | 2048 x 2048 depth | Static geometry, moving parts and every shadow-casting billboard, orthographic from 90 units along the sun direction, extent plus or minus 30, near 20, far 170. Polygon offset factor 1.5, units 3. Billboards turned to face the sun (right vector perpendicular to the sun in plan), alpha cut 0.5. | When anything moves |
| 3. Pool reflection | Half-resolution RGBA plus depth | The world mirrored about the water plane (y = 0.1), eye mirrored, everything below y = 0.11 discarded. Ring, opaque world and billboards; no glass, no water. Cleared to transparent. | Every rendered frame |
| 4. Main | Canvas | Ring (no depth test, premultiplied blend), opaque world, water, billboards sorted far to near (premultiplied blend, depth writes on), then glass (premultiplied blend, depth writes off) | Every rendered frame |

Blending everywhere is `ONE, ONE_MINUS_SRC_ALPHA`: every shader outputs premultiplied colour.

## Light

| Uniform | Value |
| --- | --- |
| Sun direction | `normalize(-0.5, 0.6, 0.6)` (from the front left, about 40 degrees up) |
| Sun colour | `(1.75, 1.66, 1.5)` linear |
| Sky colour | `(0.75, 0.79, 0.85)` |
| Ground colour | `(0.42, 0.42, 0.38)` |
| Below-horizon reflection colour | `(0.4, 0.44, 0.34)` |
| Exposure | 1.72 in the hero (the engine default is 2) |

The shading, per fragment, in linear light:

```
base = pow(vertexColour, 2.2)            // then textured per material, below
hemi = mix(ground, sky, N.y * 0.5 + 0.5)
amb  = hemi * (0.16 + 0.84 * vis) + vec3(1, 0.94, 0.86) * 0.13 * (1 - vis) + ground * max(-N.y, 0) * 0.35
c    = base * (amb + sunColour * max(dot(N, sun), 0) * shadow)
c    = pow(1 - exp(-c * exposure), 1 / 2.2)   // tone map, then back to sRGB
out  = mix(c, pageColour, fog)
```

- **Shadow**: 16 taps (4 x 4 grid) of the hardware-filtered shadow map, the grid rotated per pixel by a random angle (`hash(gl_FragCoord)`), tap spacing `0.035 / (2 * ext)` in shadow-map units, which is 3.5 cm in the world. Normal offset 0.05, depth bias 0.0006.
- **Sky visibility** (the soft ambient occlusion): 8 taps of the top-down depth map on a fixed Poisson disc (`(-.61,.33) (.12,-.82) (.74,.41) (-.28,-.31) (.35,.9) (-.92,-.24) (.58,-.36) (-.1,.52)`), rotated per pixel, radius 0.9 m, sampled at `p + N * 0.35 + (0, 0.05, 0)`, bias 0.0016. Anything with something above it reads darker and slightly warmer (the `0.13` warm bounce term).
- **Glass specular**: Blinn-Phong on frames only (material 3), exponent 40, strength 0.1, plus a 1.2% sky lift.

## Fog

```
fog = max(1 - exp(-distanceToCamera * 0.0015), smoothstep(40, 120, length(p.xz)))
```

Two terms. The first is a faint distance haze. The second is **radial from the world origin**, not from the camera: everything beyond 40 m from the house fades to the page colour, and beyond 120 m it is the page colour exactly. That is why the lawn never shows a horizon line. A stock `THREE.Fog` is camera-based and will not reproduce it.

Fog mixes in the final sRGB values, after tone mapping, toward the page colour handed in from CSS (`#E8E8E4`). Distant geometry therefore lands on exactly the colour of the page around the canvas.

## Materials

UVs come from object-space position, picked by the dominant axis of the object-space normal: top faces use `xz`, side faces facing x use `zy`, the rest `xy`. One metre is one UV unit.

| Id | Surface | Recipe |
| --- | --- | --- |
| 0 | Plaster, furniture | Vertex colour times `0.955 + 0.09 * fbm(uv * 2.1)` |
| 1 | Oak cladding | Wood texture at `uv * (0.62, 0.38)`, desaturated 38%, times 1.5. Boards every 0.14 m along u, each board 0.9 to 1.1 bright (hash), joints darkened 55% with an anti-aliased line (`fwidth`) |
| 2 | Concrete, paving | `0.86 + 0.28 * fbm(uv * 1.7)`. Top faces also get 1.2 m paving joints darkened 40% |
| 3 | Frames, rails, canopy | Plain colour plus the specular above |
| 4 | Lawn | Grass texture at two scales (`xz * 0.23` and `xz * 0.049 + 0.31`), averaged, desaturated to 42%, tinted `(1.16, 0.98, 0.74)`, varied by `0.6 + 0.62 * fbm(xz * 0.33)`, and lifted to dry straw `x (1.55, 1.3, 0.86)` where a large noise `fbm(xz * 0.06)` is high, only 9 to 20 m out from the house. Final times 0.62 |
| 6 | Shadow catcher (configurator floor) | No colour of its own: the page colour times `mix(0.7, 1, 0.45 * vis + 0.55 * shadow * smoothstep(0, 0.2, ndl))`, then the radial fog. The object stands on the section itself |
| 7 | Lamp | Unlit: vertex colour with fog only (the dining pendant, `(1, 0.93, 0.78)`) |
| 8 | Oak furniture | The wood texture without the board lines |

`fbm` is four octaves of value noise (`p * 2.03 + 17` per octave, amplitude halving).

**Glass** (its own program):

```
F    = 0.09 + 0.91 * pow(1 - dot(N, V), 5)        // N flipped to face the viewer
R    = reflect(-V, N)
spec = pow(max(dot(R, sun), 0), 900) * 3
out  = vec4(env(R) * F + tint * a * (1 - F) + spec, F + a * (1 - F) + spec)
```

`env(R)` looks the reflected ray up on the backdrop ring: below the horizon it is the ground reflection colour (darkening to 70% as it points down); above, the elevation maps to the ring's texture row and the angle to its column, so the windows reflect the same misty treeline the scene stands in. Above the ring it returns the page colour. Clear triple glazing is tint `(0.62, 0.70, 0.68)` at `a = 0.1`.

**Water** (the pool, its own program): a single quad at y = 0.1 samples the reflection pass at its screen position, nudged by a ripple of summed sines (`amplitude 0.0016`, speeds 0.4 to 0.9 rad/s). Wherever the reflection is empty it shows the page colour. Fresnel `0.03 + 0.97 * pow(1 - V.y, 5)`; the result mixes a dark green-black `(0.10, 0.125, 0.115)` toward the reflection by `clamp(F * 1.1 + 0.3, 0, 1)`.

## The backdrop ring

The distant forest and hills are one image wrapped on a cylinder, not geometry. In the reference that image is a photograph. The house kit uses no photographs: it paints its own backdrop in code at load (2048 x 512, misty foothills planted with small copies of the scene's tree sprites) and maps it onto the same cylinder in the same way.

| Setting | Value |
| --- | --- |
| Cylinder | Radius 280, from y = -10, height 98, 96 segments, centred on the origin |
| Texture | `backdrop.png`, 2304 x 768, opaque. Repeated 6 times around, mirrored on each repeat, clamped vertically |
| Colour | `texel * pageColour / skyReference`. `skyReference` is the average colour of the image's top 4 rows when shrunk to 48 x 16 (measured `0.797, 0.811, 0.841`). This rescales the image so its own sky becomes exactly the page colour |
| Alpha | `smoothstep(0.40, 0.54, v)`: the top 40% of the image (its sky) is fully transparent, and the treeline fades in below that |
| Haze | Colour mixed toward the page colour by `0.3 + 0.7 * smoothstep(0.82, 1, v)`: always 30% hazy, and the bottom 18% dissolves completely |
| Order | Drawn first, no depth test, premultiplied |

From the camera the visible band sits between about 8 and 49 m above the ground at 280 m away: a low treeline a few degrees above the horizon.

## Billboards (trees and grasses)

Each tree is one camera-facing quad that turns only about the vertical axis.

- Quad from `x = -0.5 to 0.5`, `y = 0 to 1`, scaled to `w x h` at the trunk base. `w = h * aspect`, where aspect and UVs come from the **alpha bounding box** of the sprite (measured on a 160 px copy, alpha over 50), so transparent margins never count.
- Textures are uploaded **premultiplied**. The shader un-premultiplies, desaturates (`sat`) and scales (`gain`), fogs toward the page colour by `1 - exp(-distance * 0.005)`, then re-premultiplies with `alpha = smoothstep(cut, 0.8, a) * fade`. `cut` is 0.3 in colour, 0.5 in the shadow pass.
- **Clearing the view**: a tree taller than 2.5 m standing between the camera and the house (closer than 90% of the camera distance and laterally inside about a third of its own width) fades out, so the house is never hidden while it turns.
- Drawn far to near after the opaque world.

| Sprite | Size | Transparent | Saturation, gain | Used for |
| --- | --- | --- | --- | --- |
| `tree-birch.png` | 1024 x 1536 | 51% | 0.80, 1.00 | 9 birches round the house, 7.2 to 11 m tall |
| `tree-broad.png` | 1280 x 1280 | 36% | 0.78, 0.96 | 4 large broadleaves, 9.5 to 12.5 m |
| `tree-spruce.png` | 1024 x 1536 | 73% | 0.70, 0.92 | Most of the far forest |
| `grass-clump.png` | 1024 x 1024 | 35% | 0.80, 1.00 | Ornamental grass, 1 to 1.75 m |

Placement (a seeded generator, `seed = seed * 16807 mod 2147483647`, starting at 7, so every visit is identical):

- 13 named trees at fixed spots ringing the house, alternate ones mirrored.
- 70 far trees on a ring 58 to 132 m out: 72% spruce (15 to 25 m), 16% birch, 12% broadleaf (10 to 15 m). These cast no shadow.
- Grass clumps along the front terrace edge (every 1.1 to 1.6 m), down the west edge, in pairs along the stepping-stone path, and 26 more scattered 13 to 24 m out (never in front of the main facade).

## The model

Metres, ground at y = 0, the main facade facing +z.

| Part | Geometry |
| --- | --- |
| Ground | One 600 x 600 m quad, lawn material |
| Plinth | `x -8 to 8, y 0 to 0.15, z -4.5 to 4.5`, concrete; oak floor inset 0.32 |
| Terraces | Paving 0.13 high: front `x -11.4 to 3.4, z 4.5 to 8.4`; west strip; a short east apron; 7 stepping stones 1.6 x 0.85 at a 1.25 m pitch leading away |
| Ground floor | Walls 0.32 thick, 2.9 high, set on the plinth. Openings cut by a `wall()` helper that tiles boxes around each hole. Slab 3.05 to 3.35 |
| Upper box | A 12 x 9.2 m volume, shifted west: it oversails the ground floor by 1.6 m at the west end and 1.1 m at the front, and sits 0.9 m back from the rear wall. Slab 3.35 to 3.65, walls 2.65 high, roof 6.3 to 6.6 |
| Roof terrace | Over the east third of the ground floor, paved, with a 1.05 m frameless glass balustrade on three sides and a dark cap rail |
| Entrance | An oak-clad bay (material 1) with a dark steel canopy `x 4 to 6.6` at 2.88 m |
| Pool | Rim 0.25 wide, 0.16 high, `x -11.2 to -1.4, z 10.2 to 13.6`; water quad at 0.1 |
| Interior | Boxes visible through the glass: oak core, partition, rug, sofa, side tables, a dining table on four legs with six chairs, the pendant (material 7), a kitchen island, a bed and wardrobe upstairs |

Colours: plaster `#F1F0EB`, plaster in shade `#ECEAE3`, concrete `#C2C0B9`, paving `#D2D0C9`, pool rim `#B3B1AA`, frames `#2A2B29`, dark furniture `#3A3936`, sofa `#B4AEA2`, rug `#D6D2C8`, linen `#E8E5DD`, oak white (the texture carries it), oak floor `(0.93, 0.91, 0.87)`.

### Openings

Every opening is built by one function from a width, height, type and handing.

| Part | Value |
| --- | --- |
| Frame | 0.055 face, 0.12 deep, set back 0.16 from the wall face; sill 0.025 |
| Leaf | 0.05 profile, 0.056 deep, glass quad inside |
| Slide | Two leaves, the moving one travels its width less 0.1 |
| Pivot | Leaf pivots 20% in from its edge, opens `1.42 rad` (81 degrees); solid oak with bar handles |
| Fold | `n` leaves, alternate leaves turning `plus or minus 1.4 rad` and walking along the track |
| Tilt | Leaf tips in about its bottom edge, `0.21 rad` (12 degrees) |
| Turn | Leaf swings about its side, `1.15 rad` (66 degrees) |

Each moving leaf is its own small mesh with a model matrix; everything else is baked into the static buffers.

### Device state

Each of the five hotspots owns a number from 0 to 1. It moves linearly toward its target at `1 / 1.5` per second and the model is posed with `smoothstep` of it, so every motion takes 1.5 s with soft ends. Three of the five start open, so the house looks lived in before anyone touches it. Any movement marks the shadow map dirty.

## Camera

| Setting | Value |
| --- | --- |
| Projection | Perspective, vertical 30 degrees, near 0.4, far 700 |
| Target | `(-2.9, 3.1, 1.5)` |
| Eye | On a circle round the target: `x = tx + r sin(az)`, `z = tz + r cos(az)`, and **y fixed at 4.3 m** (absolute, 1.2 m above the target) |
| Radius | `38 * max(1, 1.45 / aspect)` |
| Lens shift | The projection is pre-multiplied by a translation of `-0.17` in clip-space y: the picture slides down 8.5% of the viewport with no tilt, leaving sky for the headline |
| Intro | Starts at 58 degrees and eases to 24: `az += delta * min(1, dt * 3)` |
| Autoplay | 4 degrees per second, only while visible |
| Drag | 0.2 degrees per pixel, the house follows the pointer, horizontal only, pointer capture, `touch-action: pan-y` so the page still scrolls |
| Pause | 3.5 s after any input; 5 s while the pointer is on a hotspot or legend row |
| Legend click | If the device faces away (`facing < 0.3`), the camera eases to that device's preferred angle (16, 6, 58, 350, 326 degrees) |
| Scrubber | Track position maps straight to 0 to 360 degrees |
| Frame step | `dt` capped at 0.05 s |

## Hotspots

Each device has an anchor point and an outward normal. Every frame the anchor is projected to screen; the hotspot hides (opacity, 0.35 s) when `dot(normal, toCamera) < 0.14` or the point falls within 24 px of the sides, 96 px of the top or 130 px of the bottom. Markup is HTML over the canvas: a 30 px disc with the number, a label that grows from `max-width: 0` to 240 px in 0.4 s on hover, and a 1 px ring that pings outward (`scale 1 to 1.9`, fading, every 2.8 s).

## Loading

Seven textures load in parallel (`grass`, `wood`, `backdrop`, `tree-birch`, `tree-broad`, `tree-spruce`, `grass-clump`); the scene starts when all have arrived. The canvas sits at opacity 0 and fades in over 0.7 s when the first frame is drawn (`.ready`). If anything fails, the hero shows a still image instead.

| Texture | Size | Notes |
| --- | --- | --- |
| `grass.png` | 1024 x 1024 | Tiling lawn, mean `rgb(94, 121, 47)` |
| `wood.png` | 1024 x 1024 | Tiling pale oak, mean `rgb(229, 187, 133)` |
| `backdrop.png` | 2304 x 768 | The forest panorama, mean `rgb(169, 174, 179)` |
| Sprites | See billboards | RGBA cut-outs |

Mipmaps, trilinear filtering and 8x anisotropy on all of them.

The house kit loads none of these files. It paints every texture in code at load (lawn, oak, backdrop hills, birch, broadleaf, spruce, ornamental grass, tea bush) and keeps the same filtering.

## The second scene (configurator)

The same engine draws the configurator with different settings, and it is the clearest example of a scene sitting inside a section rather than on top of it:

| Setting | Hero | Configurator |
| --- | --- | --- |
| Page colour | `#E8E8E4` (page) | `#F3F3F0` (paper, the section's own background) |
| Shadow extent | 30 | 8.5, centred on `(0, 1.2, -0.6)` |
| Fog | radial 40 to 120 m, haze 0.0015 | radial 11 to 26 m, no haze |
| Floor | Lawn (material 4) | Shadow catcher (material 6) |
| Sun | `(-0.5, 0.6, 0.6)` | `(-0.5, 0.72, 0.56)` |
| Camera | fov 30, r 38, eye y 4.3, shift -0.17 | fov 28, `r = 10.6 * max(1, 1.55 / aspect)`, eye y 2.1, target `(0, 1.5, -0.3)`, shift +0.02, drag 0.3 degrees per pixel |

## Gargoyle upgrades beyond the reference

The kit (`scene/house-scene.js`) recreates everything above, then goes further in three directions: finish, light and speed. None of it changes the seams in section 08.

### Finish

| | What | Why |
| --- | --- | --- |
| 1 | **Plaster and concrete relief.** Two octaves of value noise perturb the normal (plaster at 9 and 41 cycles a metre, concrete at 6 and 29), plus a 4% tonal mottle and a soft darkening of every wall below 0.85 m. | A flat white box reads as a model. A grazing sun now picks out a trowelled surface, and the base of each wall looks weathered. |
| 2 | **Per-material sheen.** Blinn highlights: metal 40, oak 24, concrete 16, plaster 10 (exponents), each scaled by the sun shadow. | Frames catch the light, plaster stays matte. |
| 3 | **Glass reflects a sky.** Above the horizon the glass mirrors a gradient from the page colour to a cool blue, and below it the backdrop ring. | The reference's glass goes grey when the ring is off. |
| 4 | **The details a built house has.** 45 mm aluminium copings with a 30 mm drip, sills under every window that stops short of the floor, a downpipe and hopper, a 450 mm gravel margin where the house meets the lawn, the balustrade glass standing in an aluminium shoe, linen curtains drawn to the sides, a painting in the living room, a dining table for six on the terrace, two teak loungers facing the pool, and two lounge chairs, a low table and a planter on the roof terrace. | These are what make it read as built rather than modelled. |
| 5 | **Fixtures.** The two cameras are white bullet housings (body, sun shield, dark lens face, wall arm). Eight soffit downlights sit in the overhang on the garden circuit, each with a pool of light on the paving. | The devices look like the products Gargoyle installs. |

New material ids: 5 gravel (two scales of pebble noise), 11 linen (vertical folds, lets 35% more ambient through), 12 plain paint (no relief).

### Light

**Screen-space ambient occlusion**, at half resolution, after the shadow pass:

1. Depth prepass of the shadow scene from the camera, with every billboard hidden (grass and trees would otherwise speckle the lawn).
2. 14 taps on a spiral. Each sample's UV is snapped to a depth texel centre, because reading the nearest texel's depth at an unsnapped position puts grazing surfaces in the wrong place and covers the far lawn in grain.
3. A bounded cosine estimator: each tap adds `max(cos - 0.12, 0) * (1 - d²/r²)`, so no tap counts for more than one. The usual `1 / distance` weighting let a 40 mm rail black out a square metre of wall.
4. Radius 0.6 m, intensity 0.9, squared for contrast, faded out between 30 and 60 m.
5. The spiral's rotation follows an ordered 4 by 4 pattern (index times 9, mod 16), and a 4 by 4 depth-aware blur averages it away exactly, so no noise is left.
6. It multiplies the ambient term fully and the sun term by 30%. The sun keeps its punch, and corners, reveals, sills and the feet of walls darken.

**Tone curve.** After the reference's exposure curve, a 0.18 mix toward a smoothstep S-curve gives deeper shadows and the same highlights.

### Speed

| | What | Effect |
| --- | --- | --- |
| 1 | **Textures painted in a Worker.** All sprites, the lawn, the oak and the backdrop are painted on an `OffscreenCanvas` in `scene/paint-worker.js` and transferred as raw pixels. If the Worker is missing or takes over 6 s, they are painted on the main thread instead. | The main thread stays free while the page loads. On a warm cache the first frame lands about 0.3 s after navigation. |
| 2 | **One paint per page.** Every scene on a page shares the same textures promise. | Four scenes cost one paint. |
| 3 | **Lazy start.** Rooms, stills and bands boot only within 400 px of the viewport. | A page pays only for the scenes it shows. |
| 4 | **Render on change.** A scene draws when something moves (camera, device, scroll, theme). When idle, only the hero and rooms redraw, at 30 fps, to keep the pool rippling, and nothing draws off screen. | Idle cost is close to zero. |
| 5 | **Dynamic resolution.** While animating, a running average of the frame interval scales the drawing buffer between 0.55 and 1 times the device pixel ratio, checked every 45 frames: down 15% above 23 ms, up again below 12.5 ms. | Slow GPUs keep their frame rate, and fast ones keep full sharpness. |
| 6 | **Quarter-resolution reflection** for the pool, and **half-resolution AO**. | The two extra passes cost a fraction of the main pass. |
| 7 | **Stills from one engine.** Project cards render into one offscreen canvas at the card's size and copy the result into each 2D canvas. | Any number of stills, one WebGL context. |

Measured in the preview at 2560 by 1600 drawing pixels, with every pass on: a median frame of 7.0 ms (p90 8.9 ms), 191 draw calls and 4,400 triangles.

### Debugging

Add `?gdebug` to a page URL to collect each engine on `window.__g`. `engine.lastView` holds the last camera, and `engine.ao2` holds the occlusion target, readable with `renderer.readRenderTargetPixels`.
