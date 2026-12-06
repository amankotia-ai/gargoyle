# Button

The pill button is the only filled control on the page: ink fill, white label, an 8px lamp dot before the label, and a lamp fill on hover.

## Anatomy
- Height `space-48` (48px); compact variant 40px (navigation only).
- Padding 0 `space-24` 0 `space-20`: the dot side is tighter so the label looks centred.
- `radius-pill`, weight 500, `body` size, never wraps.
- Dot: 8px `radius-round` in `lamp`; gap `space-12` to the label.

## States
| State | Fill | Label | Dot |
|---|---|---|---|
| Rest (Day) | `ink` | `on-ink` | `lamp` |
| Hover (Day) | `lamp` | `on-lamp` | `on-lamp` |
| Rest (Night) | `lamp` | `on-lamp` | `on-lamp` |
| Hover (Night) | `ink` (cream) | `on-lamp` | `on-lamp` |
| Focus | as rest, plus `shadow-focus` | | |

Colour transitions run `--dur-quick` (0.3s). No scale, no shadow, no press animation.

## Rules
- One primary button per view region. The hero has two (nav and hero foot) because they sit 700px apart.
- Labels are verbs that name the outcome: "Book a consultation", "Estimate your home", "Add to my home". Never "Submit", "Click here", "Learn more".
- Full-width (`g-btn--block`) only inside the estimator sheet.
- Secondary actions are text links (`g-link`: 1px underline, 4px offset), not outlined buttons. The system has no ghost button.
- The circular play button (`g-play`, 48px, 1px ink border, fills ink on hover) is the only icon button. It always carries an `aria-label` and `aria-pressed`.

## Markup
```html
<a class="g-btn" href="/contact"><i></i>Book a consultation</a>
<a class="g-btn g-btn--sm" href="/estimate"><i></i>Estimate your home</a>
```

## From the reference
Identical construction to Vano's `.btn` (48px, 0 24 0 20 padding, signal dot). Gargoyle swaps the green signal for `lamp` and adds a visible focus ring the reference lacked.
