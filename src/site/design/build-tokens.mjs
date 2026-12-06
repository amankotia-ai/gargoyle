/* Generates tokens.css from design-system/tokens.json, the same way the design system's preview server does:
   colour and shadow tokens per theme (Day on :root and [data-theme="light"], Night on [data-theme="dark"]),
   then spacing, radius, blur, z-index and the font family, then one class per type style.
   Run: node src/site/design/build-tokens.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, '../../../design-system/tokens.json');
const t = JSON.parse(fs.readFileSync(src, 'utf8'));
const themes = t.color.themes.map((x) => x.id);
const val = (v, th) => (v && typeof v === 'object' ? (v[th] ?? v[themes[0]]) : v);

const out = [
  '/* Generated from design-system/tokens.json by build-tokens.mjs. Do not edit by hand: change the tokens and rerun. */',
];
themes.forEach((th, i) => {
  const sel = i === 0 ? `:root, [data-theme="${th}"]` : `[data-theme="${th}"]`;
  const decl = [
    ...t.color.tokens.map((x) => `  --${x.name}: ${val(x.value, th)};`),
    ...(t.shadow?.tokens ?? []).map((x) => `  --${x.name}: ${val(x.value, th)};`),
  ];
  out.push(`${sel} {\n${decl.join('\n')}\n}`);
});
const fixed = [];
for (const fam of ['spacing', 'radius', 'blur', 'zIndex']) {
  for (const x of t[fam]?.tokens ?? []) fixed.push(`  --${x.name}: ${x.value};`);
}
for (const [k, v] of Object.entries(t.type.families)) fixed.push(`  --font-${k}: ${v};`);
out.push(`:root {\n${fixed.join('\n')}\n}`);
for (const g of t.type.groups) {
  for (const st of g.styles) {
    out.push(
      `.${st.name} { font-family: var(--font-${g.family}); font-size: ${st.fontSize}; line-height: ${st.lineHeight}; font-weight: ${st.fontWeight}; letter-spacing: ${st.letterSpacing ?? 'normal'}; }`,
    );
  }
}
fs.writeFileSync(path.join(here, 'tokens.css'), out.join('\n') + '\n');
console.log('tokens.css written');
