# Range

A native range input drawn as a 1px ink line with a 16px ink thumb, used to size a room or count devices in the estimator.

## Anatomy
- Track: 1px `ink`. Thumb: 16px `radius-round` `ink`. Hit height 28px.
- Lives in a `g-param`; the `<output>` above it updates on every `input` event (set `data-out` and `data-unit`, the bundle formats numbers in Indian grouping).

## Rules
- Use the native `<input type="range">`: keyboard and screen readers work for free. Always give it an `aria-label` with the unit.
- Steps must be meaningful: 10 sq ft for area, 1 for device counts.
- Numbers follow Indian grouping (`toLocaleString('en-IN')`): 1,20,000 not 120,000. Units after a space: "320 sq ft", "6 bulbs".
- Focus moves the `shadow-focus` ring onto the thumb, not the track.
