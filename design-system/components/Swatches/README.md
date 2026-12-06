# Swatches

Round 30px discs for choosing a colour or finish, with a 1px ink ring 5px outside the chosen one.

## Anatomy
- Disc `chip` (30px), `radius-round`, `shadow-inset` so pale swatches hold their edge on stone.
- Chosen: an `ink` ring at inset -5px, `radius-round`.
- Gap 10px. Always inside a `g-param` with the chosen value spelled out in words.

## Rules
- The value is always written out ("2700 K, warm"). Colour alone never carries the choice.
- Each disc has an `aria-label` with the same words.
- Swatch fills are content, not tokens: bulb temperatures, switch plate finishes, fabric colours. Use the true product colour.
- Gargoyle's main use: Aqara bulb colour temperature (2200 to 6500 K) in the estimator, and switch plate finish.
