# Hotspot

A 30px numbered dot pinned to a device in the 3D house; on hover it opens into a pill that says what a click will do, and it turns lamp when that device is on.

## Anatomy
- Anchor (`g-hs-anchor`): a zero-size element moved every frame with `transform: translate(x, y)` to the device's projected screen position.
- Pill (`g-hs`): centred on the anchor (-15px, -15px), height `chip`, `radius-pill`, `ink` fill, `on-ink` text, weight 500.
- Number: a 30px-wide cell. Label: `max-width` animates 0 to 260px over `--dur-reveal` with `--ease-swift`, plus 14px right padding.
- Ping: a 1px `ink` ring that scales 1 to 1.9 and fades over 2.8s, forever (switched off by reduced motion).

## States
| | Fill | Text | Label shows |
|---|---|---|---|
| Off | `ink` | `on-ink` | what turning it on does: "Turn on the living room" |
| On | `lamp` + 1px ink ring | `on-lamp` | what turning it off does: "Turn off the living room" |
| Hidden | opacity 0, no pointer | | the device faces away, or is off the safe area |

`.hi` opens the label without hover: the matching legend row sets it on its hotspot.

## Visibility rule (from the reference)
Hide the hotspot when the device faces away from the camera, `dot(normal, toCamera) < 0.14`, or when its projection falls outside the safe area: 24px from the sides, 96px from the top (under the nav), 130px from the bottom (above the hero foot). Fade with `--dur-base`.

## Rules
- Labels are imperative and specific: verb, then the room ("Close the bedroom shades"). Never the product name; the product name is in the legend.
- Numbers match the legend and the system cards (01 to 05).
- Clicking a hotspot pauses auto-rotation for 3.5s; hovering pauses it for 5s, so the hotspot does not slide away from the pointer.
- Set `data-k`, `data-on-text`, `data-off-text`, and a `<span data-label>`; the bundle keeps the label, `on` class and `aria-pressed` in sync with the legend.
