/* Page layout for /solutions, on top of the design system (bundle.css is loaded globally by the shell).
   Only grid placement and the one-breakpoint stacking live here; every colour, size and space is a token.
   Rendered as a <style> element by the page so the prerendered HTML is laid out before any script runs. */
export const solutionsCss = `
.so-head > p.g-lead { padding-bottom: 6px; }
/* Footer anchors land below the fixed navigation */
.so-systems > li[id], #lighting { scroll-margin-top: var(--space-96); }

.so-rooms { align-items: start; row-gap: var(--space-48); }
.so-rooms > .g-rooms { grid-column: 1 / 5; }
.so-rooms > .g-shots { grid-column: 5 / 13; aspect-ratio: 1536 / 1088; margin-right: calc(-1 * var(--margin));
  background: var(--cream); }

.so-cols { row-gap: var(--space-72); }
.so-cols > li { grid-column: span 4; border-top: 1px solid var(--ink); padding-top: 14px; display: flex; flex-direction: column; }
.so-cols .so-top { display: flex; justify-content: space-between; color: var(--slate); }
.so-cols h3 { margin: var(--space-36) 0 var(--space-12); }
.so-cols p { color: var(--slate); margin-bottom: var(--space-28); max-width: 38ch; }
.so-cols .g-spec { margin-top: auto; }
.so-note { margin-top: var(--space-48); max-width: 64ch; }

.so-why { align-items: start; row-gap: var(--space-72); }
.so-stack { margin-bottom: var(--space-96); }
.so-stack > h2 { grid-column: 1 / 9; }
.so-why > div { grid-column: 1 / 5; position: sticky; top: 112px; }
.so-why > .g-stats { grid-column: 5 / 13; }

.so-close { margin-bottom: 0; }
.so-close > div { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-28); }
.so-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-20) var(--space-28); }

@media (max-width: 980px) {
  .so-stack > h2, .so-rooms > .g-rooms, .so-rooms > .g-shots, .so-cols > li, .so-why > div, .so-why > .g-stats { grid-column: 1 / 13; }
  .so-rooms > .g-shots { margin-right: calc(-1 * var(--margin)); margin-left: calc(-1 * var(--margin)); }
  .so-why > div { position: static; }
  .so-cols h3 { margin-top: var(--space-20); }
  /* bundle.css drops the column rules and padding below 980px but adds no gap, so neighbouring cards touch */
  .so-systems.g-systems { column-gap: var(--gutter); }
  /* Half-width columns are too narrow for label and value side by side: stack them */
  .so-systems .g-spec > div { flex-direction: column; gap: 2px; }
  .so-systems .g-spec dd { text-align: left; }
}
`;
