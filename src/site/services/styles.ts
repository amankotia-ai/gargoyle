/* Page layout for /services, on top of the design system (bundle.css is loaded globally by the shell).
   Only grid placement and the one-breakpoint stacking live here; every colour, size and space is a token.
   Rendered as a <style> element by the page so the prerendered HTML is laid out before any script runs. */
export const servicesCss = `
.sv-head > p.g-lead { padding-bottom: 6px; }
.sv-stack { margin-bottom: var(--space-96); }
.sv-stack > h2 { grid-column: 1 / 9; }

.sv-stages .g-ptabs { grid-template-columns: repeat(4, 1fr); }
.sv-panel { margin-top: var(--space-48); row-gap: var(--space-40); align-items: start; }
.sv-panel > p { grid-column: 1 / 7; max-width: 56ch; }
.sv-panel > dl { grid-column: 8 / 13; }

.sv-cover { align-items: end; row-gap: var(--space-48); }
.sv-cover > figure { grid-column: 1 / 9; }
.sv-cover > .g-legend { grid-column: 9 / 13; width: auto; min-width: 0; background: none; padding: 0;
  -webkit-backdrop-filter: none; backdrop-filter: none; }
.sv-cover .g-axon { max-height: 640px; }

.sv-pair { align-items: end; row-gap: var(--space-20); margin-bottom: var(--space-40); }
.sv-pair > div { grid-column: 1 / 5; }
.sv-pair > p { grid-column: 5 / 11; }
.sv-note { margin-top: var(--space-28); max-width: 64ch; }

.sv-areas { row-gap: var(--space-72); }
.sv-areas > li { grid-column: span 3; border-top: 1px solid var(--ink); padding-top: 14px; display: flex; flex-direction: column; }
.sv-areas .n { color: var(--slate); }
.sv-areas h3 { margin: var(--space-36) 0 var(--space-12); }
.sv-areas p { color: var(--slate); margin-bottom: var(--space-28); max-width: 34ch; }
.sv-areas .g-spec { margin-top: auto; }

.sv-close { margin-bottom: 0; }
.sv-close > div { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-28); }
.sv-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-20) var(--space-28); }

@media (max-width: 980px) {
  .sv-stack > h2, .sv-panel > p, .sv-panel > dl, .sv-cover > figure, .sv-cover > .g-legend,
  .sv-pair > div, .sv-pair > p { grid-column: 1 / 13; }
  .sv-cover > .g-legend--static { display: block; }
  .sv-stages .g-ptabs { grid-template-columns: 1fr 1fr; }
  /* The 15% and 13% shares are too narrow for their labels at phone width: the labels wrap into one row,
     still coloured to match their shares. */
  .sv-share .g-slats__legend { display: flex; flex-wrap: wrap; gap: var(--space-4) var(--space-16); }
  .sv-areas > li { grid-column: 1 / 13; }
  .sv-areas h3 { margin-top: var(--space-20); }
  .sv-panel { margin-top: var(--space-28); }
}
`;
