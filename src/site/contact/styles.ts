/* Layout rules for the Contact page only, rendered as an inline <style> so the prerendered HTML is styled
   before the page chunk loads. Everything else comes from the design system classes. */
export const contactCss = `
.ct-s { padding: var(--section) var(--margin) 0; }
.ct-s--last { padding-bottom: var(--section); }
.ct-top { padding-top: var(--space-144); }
.ct-top .g-head { margin-bottom: 0; }
.ct-top .g-head > div { display: flex; flex-direction: column; gap: var(--space-40); }
.ct-top .g-spec a { transition: color var(--dur-quick); }
.ct-top .g-spec a:hover { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }

.ct-row { align-items: start; }
.ct-row > .ct-side { grid-column: 1 / 4; display: flex; flex-direction: column; gap: 8px; }
.ct-row > .ct-side p { max-width: 30ch; }
.ct-row > .ct-side .g-link { align-self: flex-start; margin-top: var(--space-12); color: var(--ink); }
.ct-row > .ct-main { grid-column: 4 / 13; min-width: 0; }
.ct-row > .ct-main.ct-narrow { grid-column: 4 / 10; }
.ct-row + .ct-row { margin-top: var(--space-72); }
.ct-tray-wait { height: 88px; }
.ct-form { display: flex; flex-direction: column; gap: 22px; }
.ct-form > div:last-child { margin-top: var(--space-20); }
.ct-sent { display: flex; flex-direction: column; gap: var(--space-16); max-width: 52ch; }
.ct-sent:focus { box-shadow: none; }
.ct-sent .g-link { align-self: flex-start; }

.ct-expect { row-gap: var(--space-40); }
.ct-expect > li { grid-column: span 3; border-top: 1px solid var(--ink); padding-top: 14px; }
.ct-expect h3 { font-weight: 500; margin-bottom: 6px; }
.ct-expect p { color: var(--slate); max-width: 30ch; }
.ct-expect .g-link { display: inline-block; margin-top: 10px; color: var(--ink); }
.ct-list { grid-column: 4 / 13; }

@media (max-width: 980px) {
  .ct-top { padding-top: calc(var(--space-72) + var(--space-48)); }
  .ct-row > .ct-side, .ct-row > .ct-main, .ct-row > .ct-main.ct-narrow, .ct-list { grid-column: 1 / 13; }
  .ct-row > .ct-main, .ct-list { margin-top: var(--space-28); }
  .ct-expect > li { grid-column: 1 / 13; }
  /* one week in view on a phone: two weeks of six days do not fit 335px */
  .ct-book .g-week { flex-basis: 100%; }
}
`;
