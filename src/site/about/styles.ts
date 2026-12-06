/* Layout rules for the About page only. Rendered as an inline <style> so the prerendered HTML is styled
   before the page chunk loads. Everything else comes from the design system classes. */
export const aboutCss = `
.ab-s { padding: var(--section) var(--margin) 0; }
.ab-s--cream { background: var(--cream); padding-bottom: var(--section); margin-top: var(--section); }
.ab-s--cream + .ab-s { padding-top: var(--section); }
.ab-s--last { padding-bottom: var(--section); }
.ab-top { padding-top: var(--space-144); }
.ab-top .g-head { margin-bottom: 0; }
.ab-top h1 { grid-column: 1 / 9; }

.ab-points { row-gap: var(--space-40); }
.ab-points > li { grid-column: span 4; border-top: 1px solid var(--ink); padding-top: 14px; }
.ab-points h3 { margin-bottom: 8px; }
.ab-points p { color: var(--slate); max-width: 34ch; }

.ab-area { border-top: 1px solid var(--ink); }
.ab-area > li { align-items: baseline; padding: 20px 0 28px; border-top: 1px solid var(--line); }
.ab-area > li:first-child { border-top: 0; }
.ab-area .k { grid-column: 1 / 2; color: var(--slate); }
.ab-area h3 { grid-column: 2 / 6; }
.ab-area p { grid-column: 6 / 11; color: var(--slate); max-width: 52ch; }

.ab-proof { align-items: start; }
.ab-proof > .g-lead { grid-column: 1 / 5; max-width: 22ch; position: sticky; top: 112px; }
.ab-proof > .g-stats { grid-column: 5 / 13; }

.ab-start { margin-top: var(--space-96); align-items: start; }
.ab-start > h3 { grid-column: 1 / 4; }
.ab-start > div { grid-column: 4 / 13; display: flex; flex-direction: column; gap: var(--space-28); align-items: flex-start; }
.ab-start p { color: var(--slate); max-width: 52ch; }
.ab-start .ab-go { display: flex; align-items: center; gap: var(--space-24); flex-wrap: wrap; }

.ab-mirror > :first-child { grid-column: 1 / 5; }
.ab-mirror > :last-child { grid-column: 5 / 13; text-align: right; }
.ab-cards { align-items: start; }
.ab-note { margin-top: var(--space-24); }

@media (max-width: 980px) {
  .ab-top { padding-top: calc(var(--space-72) + var(--space-48)); }
  .ab-top h1 { grid-column: 1 / 13; }
  .ab-points > li { grid-column: 1 / 13; }
  .ab-area .k { grid-column: 1 / 3; }
  .ab-area h3 { grid-column: 3 / 13; }
  .ab-area p { grid-column: 3 / 13; margin-top: 8px; }
  .ab-proof > .g-lead, .ab-proof > .g-stats { grid-column: 1 / 13; position: static; max-width: none; }
  .ab-proof > .g-stats { margin-top: var(--space-48); }
  .ab-start > h3, .ab-start > div { grid-column: 1 / 13; }
  .ab-start > div { margin-top: var(--space-20); }
  .ab-mirror > :first-child, .ab-mirror > :last-child { grid-column: 1 / 13; text-align: left; }
  .ab-mirror { display: flex; flex-direction: column-reverse; }
  .ab-mirror > :first-child { margin-top: var(--space-40); }
  .ab-cards { row-gap: var(--space-48); }
  .ab-cards > .g-pj { grid-column: 1 / 13 !important; }
  .ab-start .g-steps { flex-direction: column; align-items: flex-start; gap: 12px; }
  .ab-start .g-steps li + li::before { display: none; }
}
`;
