# PlanChoice

Two ways to buy the same home, side by side in a tray: everything at once, or in two phases with a ruler that sets how much goes in phase one. The chosen plan lifts onto paper; every figure below it updates as the ruler moves.

## Why it exists
Gargoyle's buyers rarely choose a competitor; they choose "later". Showing a smaller, complete first phase next to the whole home turns "later" into "start with two rooms". Pattern from the offer reference, which compares two payout plans the same way.

## Anatomy
- `section.g-tray.g-offers` with `data-g="offers"` and `role="radiogroup"`; exactly two `article.g-offer` cards with `role="radio"`. Cards share six subgrid rows so their figures, rulers and ledgers line up.
- The lift (`::before`): `paper` with `shadow-lift`, `radius-card`, slides between cards over `--dur-lift` with `--ease-lift`.
- Head: plan name (15px, 500), one line in slate, and `g-radio` (22px; when chosen an ink disc whose lamp tick draws itself in).
- Figure: `g-amount` (72px, weight 350) with a small raised ₹ in slate, then a slate caption naming what the figure is.
- Ruler (`g-ruler`): a range drawn as ticks, ink up to the handle (now) and mist after it (later). The fixed plan uses `g-ruler fixed`, all ink, no input.
- Ledger (`g-ledger`): rows of slate labels with rate pills (`g-rate`), ending in an ink-ruled net row at 24px.
- Later (`g-later`): what remains for later. On the phased plan it is edged in mist and its amount is mist; its tooltip explains how phase two is priced.

## Behaviour
- Click, Enter or Space chooses a card; arrow keys move between them. Using the ruler chooses its card.
- Changed digits settle in with `Gargoyle.tick(el, text)`: from below when the number rises, from above when it falls.
- Below 980px the cards stack and the chosen one carries the lift itself.

## Rules
- Two plans, never three. The figures are always hardware plus 18% GST plus 20% installation plus consultancy by pincode, from the catalogue.
- Say what each figure is ("Hardware in phase one", "Total, installed"). Never show a total without its ledger.
- No discount or fee for phasing unless the founder sets one. Phase two is priced "at today's prices", and the tooltip says prices can change.
- Mist means later, never "worse". Lamp appears only as the tick in the chosen radio.
