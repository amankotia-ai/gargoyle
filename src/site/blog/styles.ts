/* Layout rules for the journal pages only. Rendered as an inline <style> so the prerendered HTML is styled
   before the page chunk loads. Type, colour and the Article column come from the design system classes
   (g-article, g-stabs, g-head, g-btn, g-link); these rules only place them and style what Markdown adds
   (lists, h3, quotes), all in tokens. */
export const blogCss = `
.bl-s { padding: var(--section) var(--margin) 0; }
.bl-s--last { padding-bottom: var(--section); }
.bl-top { padding-top: var(--space-144); }

/* Topic filter: underline tabs that scroll sideways when they do not fit */
.bl-tabs { overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
.bl-tabs::-webkit-scrollbar { display: none; }
.bl-tabs button { flex: none; white-space: nowrap; }

/* Post rows: a numbered list on rules, no boxes */
.bl-list--ruled { border-top: 1px solid var(--ink); }
.bl-list > li { border-bottom: 1px solid var(--line); }
.bl-row {
  display: grid; grid-template-columns: repeat(12, 1fr); column-gap: var(--gutter); align-items: start;
  padding: var(--space-20) 0 var(--space-36);
}
.bl-num { grid-column: 1 / 2; color: var(--slate); }
.bl-cat { grid-column: 2 / 4; color: var(--slate); }
.bl-main { grid-column: 4 / 10; display: flex; flex-direction: column; gap: var(--space-12); }
.bl-title {
  font-size: var(--fs-title); font-weight: 500; line-height: 1.05; letter-spacing: -.035em; text-wrap: balance;
  text-decoration: underline; text-decoration-color: transparent; text-decoration-thickness: 1px; text-underline-offset: 6px;
  transition: text-decoration-color var(--dur-quick);
}
.bl-row:hover .bl-title { text-decoration-color: currentColor; }
.bl-desc { color: var(--slate); max-width: 60ch; }
.bl-meta { grid-column: 10 / 13; display: flex; flex-direction: column; align-items: flex-end; gap: var(--space-4); color: var(--slate); text-align: right; }

/* Post */
.bp-top { padding-top: var(--space-144); }
.bp-crumb { grid-column: 1 / 13; margin-bottom: var(--space-24); color: var(--slate); }
.bp-crumb a { transition: color var(--dur-quick); }
.bp-crumb a:hover { color: var(--ink); }
.bp-head > h1 { grid-column: 1 / 11; margin-bottom: var(--space-72); }
.bp-body { align-items: start; }
.bp-body > .g-article { grid-column: 1 / 8; }
.g-article .bp-lead { font-size: 24px; line-height: 1.28; letter-spacing: -.018em; margin-bottom: var(--space-24); }
.bp-prose h2, .bp-prose h3, .bp-prose h4 { scroll-margin-top: calc(var(--space-72) + var(--space-40)); text-wrap: balance; }
.bp-prose h3 { font-size: 24px; font-weight: 500; line-height: 1.2; letter-spacing: -.022em; margin: var(--space-36) 0 var(--space-12); }
.bp-prose h4 { font-size: 18px; font-weight: 500; line-height: 1.4; margin: var(--space-28) 0 var(--space-8); }
.bp-prose strong { font-weight: 500; }
.bp-prose code { font-size: .9em; }
.bp-prose ul, .bp-prose ol { margin: 0 0 1em; }
.bp-prose li { position: relative; padding-left: var(--space-36); margin-bottom: .6em; font-size: 18px; line-height: 1.6; letter-spacing: -.005em; }
.bp-prose ul > li::before {
  content: ''; position: absolute; left: 6px; top: .72em; width: 5px; height: 5px;
  border-radius: var(--radius-round); background: var(--slate);
}
.bp-prose ol { counter-reset: bp-ol; }
.bp-prose ol > li { counter-increment: bp-ol; }
.bp-prose ol > li::before { content: counter(bp-ol, decimal-leading-zero); position: absolute; left: 0; top: 3px; font-size: 15px; color: var(--slate); }
.bp-prose li a, .bp-prose blockquote a { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
.bp-prose blockquote { border-left: 1px solid var(--ink); padding-left: var(--space-20); margin: var(--space-28) 0; }
.bp-prose hr { border: 0; border-top: 1px solid var(--line); margin: var(--space-48) 0; }
.bp-end {
  display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-16) var(--space-28);
  margin-top: var(--space-72); padding-top: var(--space-28); border-top: 1px solid var(--ink);
}

/* In this post: a sticky list of the subheads, the one being read in ink with a lamp dot */
.bp-toc { grid-column: 9 / 13; position: sticky; top: calc(var(--space-72) + var(--space-40)); }
.bp-toc > p { color: var(--slate); padding-bottom: var(--space-12); }
.bp-toc ol { border-top: 1px solid var(--ink); }
.bp-toc li { border-bottom: 1px solid var(--line); }
.bp-toc a {
  display: flex; align-items: center; justify-content: space-between; gap: var(--space-12);
  min-height: var(--row); padding: 10px 0; color: var(--slate); transition: color var(--dur-quick);
}
.bp-toc a:hover, .bp-toc a[aria-current] { color: var(--ink); }
.bp-toc a::after {
  content: ''; flex: none; width: 8px; height: 8px; border-radius: var(--radius-round);
  background: var(--lamp); box-shadow: var(--shadow-ring); opacity: 0; transition: opacity var(--dur-quick);
}
.bp-toc a[aria-current]::after { opacity: 1; }

.bp-related .g-head { margin-bottom: var(--space-72); }

.bp-missing h1 { margin-bottom: var(--space-40); }

@media (max-width: 980px) {
  .bl-row { grid-template-columns: auto 1fr; row-gap: var(--space-8); padding-bottom: var(--space-28); }
  .bl-num { grid-column: 1; }
  .bl-cat { grid-column: 2; }
  .bl-main, .bl-meta { grid-column: 1 / -1; }
  .bl-main { margin-top: var(--space-4); }
  .bl-meta { flex-direction: row; flex-wrap: wrap; align-items: baseline; gap: 0 var(--space-16); text-align: left; }
  .bp-head > h1 { grid-column: 1 / 13; margin-bottom: var(--space-48); }
  .bp-body > .g-article { grid-column: 1 / 13; }
  .bp-toc { display: none; }
  .g-article .bp-lead { font-size: 20px; }
  .bp-prose li { padding-left: var(--space-28); }
}
`;
