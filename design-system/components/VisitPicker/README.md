# VisitPicker

The last step of the decision flow: a tray of days, two weeks at a time, where the chosen day lifts onto paper, and a tall ink button that books the visit and repeats the chosen day under its label.

## Anatomy
- `section.g-tray.g-dates` with `data-g="dates"`.
- Pager buttons (`g-pg`, 36px circles) with `data-dir="-1"` and `data-dir="1"`; they page by one week and disable at the ends.
- `g-days > g-weeks > g-week > button.g-day`: each day shows its weekday in slate and its date at 24px. Weeks are separated by a short `line` rule. Two weeks fill the width.
- The lift (`g-weeks::before`): `paper`, `shadow-lift`, `radius-card`, 72px tall, sliding to the chosen day.
- Final button (`g-go`): 232 by 72px, `radius-card`, ink, label at 500 with the chosen day beneath at 68% opacity, lamp dot at the right. Lamp fill on hover, as every primary button.

## Behaviour
- Days are radios: click, or arrow keys to move to the next available day. Fires `g:select` with the day's `data-value` (an ISO date).
- Disabled days (too soon, fully booked) stay visible at 36% and say why in their accessible name.
- Below 980px the button drops under the days at full width.

## Rules
- Show the days Gargoyle actually visits. The preview assumes Monday to Saturday and a one-day lead time; both are for the founder to confirm.
- The line beside the tray states the promise in plain words, and only one Gargoyle can keep (the four-hour WhatsApp reply).
- Collect contact details after the day is chosen, on the next screen, never before.
- Pattern from the offer reference's close-date picker.
