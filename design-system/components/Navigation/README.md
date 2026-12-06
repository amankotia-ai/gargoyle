# Navigation

A fixed 72px bar on the 12-column grid: brand in columns 1 to 3, five links in 4 to 9, the compact primary button right-aligned in 10 to 12.

## Anatomy
- Height `space-72`, inline padding `--margin`, `z-nav`.
- Brand: ink mark (26px tall) plus ink wordmark (14px tall), 10px apart. On a night section use the light pair (see Logos).
- Links: `body`, 40px apart, a 1px underline that grows from the left on hover (`--dur-base`). The current page keeps its underline (`aria-current="page"`).
- Button: `g-btn g-btn--sm` (40px): "Book a consultation".

## Behaviour
- Transparent at the top of the page so the 3D hero runs under it.
- After 40px of scroll it turns solid: `veil` fill, `blur-veil` backdrop blur, `shadow-hairline` beneath. Add `data-g="nav"` and the bundle toggles `solid`.
- Below 980px the links hide; brand spans columns 1 to 6 and the button 7 to 12. A menu sheet is still to be designed (open item).

## Rules
- Five links, one word each: Systems, Estimator, Projects, Journal, About. Contact lives in the button.
- No dropdowns. If a section needs sub-pages, they sit on the section's own page.
