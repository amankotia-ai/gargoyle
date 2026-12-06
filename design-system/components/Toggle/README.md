# Toggle

A 30 x 16 switch that reports whether a device is on; it lives at the end of a full-width row button, never on its own.

## Anatomy
- Track 30 x 16, `radius-pill`. Off: `track`. On: `ink`.
- Knob 12px `radius-round`, 2px inset. Off: white at the left. On: `lamp`, translated 14px.
- Transition `--dur-quick` on background and transform.

## Rules
- The whole row is the button (`aria-pressed`), the switch is decoration (`<i>`). Put the class `on` on the row: the CSS selector is `.on > .g-toggle`.
- Lamp means on. A device that is on shows lamp in three places at once: the toggle knob, the hotspot fill and, in the 3D scene, the light itself.
- Rows are 44px (`row`) with a 1px `line` divider; the first row in a list takes an `ink` divider.
- Never use a toggle for a setting that needs a save step. It acts immediately.

## Markup
```html
<button class="on" aria-pressed="true">Living room lights <i class="g-toggle"></i></button>
```
