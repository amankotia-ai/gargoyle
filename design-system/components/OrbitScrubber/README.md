# OrbitScrubber

The hero's turntable control: a play/pause disc, a 1px track with 12 ticks (one every 30 degrees) and a 16px knob, and the camera bearing in three digits.

## Anatomy
- Row height `space-48`, gap `space-20`, grid columns 5 to 9 of the hero foot.
- Play: `g-play` (48px circle, 1px ink border). Shows pause while rotating.
- Track: 1px `ink` line at mid-height; ticks 10px tall, 1px wide, `ink`, drawn as a repeating gradient every `(100% - 1px) / 12`.
- Knob: 16px `ink` disc with `shadow-knob` (a 4px stone halo that cuts it out of the ticks).
- Bearing: `g-deg`, 44px wide, weight 500, right-aligned, zero-padded ("024°").

## Behaviour (exact reference values)
- Auto-rotate at 4 degrees per second when playing, visible, and not dragged.
- Any manual input (drag on the track or the canvas, a hotspot click) pauses auto-rotation for 3.5s; hovering a hotspot or legend row pauses it for 5s.
- Track drag maps x linearly to 0 to 359.99 degrees. Canvas drag: 0.2 degrees per pixel, inverted (drag right, house turns right).
- Keyboard: arrow keys step 5 degrees, Shift+arrow 30 degrees.
- Intro: on load the camera starts at 58 degrees and eases to 24 (approach factor `min(1, dt * 3)` per frame).
- Reduced motion: no auto-rotate; play starts paused.
- Hidden when WebGL is unavailable (`.no3d`).

The bundle emits `g:orbit` with `{ az }` on every change; the 3D scene listens to it.
