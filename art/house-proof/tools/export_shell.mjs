/* Export the villa's built shell (walls, floors, slabs, openings, terraces, pool rim), both storeys and the roof, from
   the engine's own builder, as triangles with their colour and material id, for the live house (src/site/scene/live). Runs the builder from a patched copy of the engine with the
   furniture, details, devices and planting switched off; the engine file itself is untouched. */
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const here = path.dirname(url.fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
let src = fs.readFileSync(path.join(root, 'src/site/scene/house-scene.js'), 'utf8');
const off = name => { const re = new RegExp(`(function ${name}\\([^)]*\\) \\{)`); if (!re.test(src)) throw new Error('missing ' + name); src = src.replace(re, '$1 return;'); };
['furnish', 'villaDetail', 'planter', 'farForest'].forEach(off);
src += '\nexport { buildVilla };\n';
const tmp = path.join(root, 'node_modules/.house-shell-export.mjs');
fs.writeFileSync(tmp, src);
const { buildVilla } = await import(url.pathToFileURL(tmp).href);

const out = { static: [], glass: [], dyn: [], water: [] };
const dummyU = () => ({ uEmit: { value: 0 }, uEmitCol: { value: [1, 1, 1] }, uGain: { value: 1 } });
const E = {
  U: new Proxy({}, { get: () => ({ value: 0 }) }),
  addStatic(g) { out.static.push(g.a.slice()); },
  addGlass(g) { out.glass.push(g.a.slice()); },
  addDyn(g, gg) { const rec = { g: g ? g.a.slice() : [], gg: gg ? gg.a.slice() : [], m: null }; out.dyn.push(rec);
    return { uM: { value: null }, set model(m) { rec.m = m; } }; },
  addGlow: dummyU, addGrid: dummyU, setWater(g, y) { out.water.push(g.a.slice()); }, setLamp() {}, addTree() {}, addTrees() {}
};
buildVilla(E);
fs.unlinkSync(tmp);

/* bake the doors' and windows' closed positions into their vertices */
const tp = (m, x, y, z) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
const det = m => m[0] * (m[5] * m[10] - m[9] * m[6]) - m[4] * (m[1] * m[10] - m[9] * m[2]) + m[8] * (m[1] * m[6] - m[5] * m[2]);
/* a mirrored leaf (a left-hand door) turns its triangles inside out: swap two corners of each to keep them facing out */
const place = (a, m) => { const r = a.slice(); if (!m) return r; for (let i = 0; i < r.length; i += 10) { const p = tp(m, r[i], r[i + 1], r[i + 2]); r[i] = p[0]; r[i + 1] = p[1]; r[i + 2] = p[2]; }
  if (det(m) < 0) for (let i = 0; i < r.length; i += 30) for (let k = 0; k < 10; k++) { const t = r[i + 10 + k]; r[i + 10 + k] = r[i + 20 + k]; r[i + 20 + k] = t; }
  return r; };
/* The moving leaves (doors, sliding glass, windows, the lock) are not in the shell: on the page the live house takes
   them from the engine as it runs, so they open and close with the story. They are kept apart here, closed, for a
   page with no engine (the tuning page). */
const res = { opaque: [].concat(...out.static), glass: [].concat(...out.glass), water: [].concat(...out.water),
  dynOpaque: [].concat(...out.dyn.map(d => place(d.g, d.m))), dynGlass: [].concat(...out.dyn.map(d => place(d.gg, d.m))) };
/* drop the lawn quad: the garden lays its own */
const keep = a => { const r = []; for (let i = 0; i < a.length; i += 30) {
  const t = a.slice(i, i + 30), mat = t[9], big = Math.abs(t[0]) > 100 || Math.abs(t[2]) > 100;
  if (mat === 4 || big) continue;
  r.push(...t); } return r; };
res.opaque = keep(res.opaque); res.glass = keep(res.glass);
const f = path.join(here, '..', '..', '..', 'public', 'house', 'shell.json'); fs.mkdirSync(path.dirname(f), { recursive: true });
fs.writeFileSync(f, JSON.stringify({ stride: 10, ...res }));
console.log('triangles', Object.fromEntries(Object.entries(res).map(([k, a]) => [k, a.length / 30])));
