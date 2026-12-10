/* The house: the engine's own shell (both storeys, the roof, the terraces, the pool) furnished with pieces modelled
   here in code and a few Poly Haven models (CC0), and lit by its lamps, each lamp in a group the story switches (the
   living room, the kitchen, the bedroom...). The moving parts (doors, sliding glass, windows, curtains) and the
   devices are the engine's own, mirrored as it runs (devices.js). Engine coordinates throughout (y up, metres). */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ASSET, PI, M, WARM, Builder, boxUV, rng, L, LAYER, whereAt, lampMat, lin } from './kit.js';

export const Y0 = .165, Y2 = 3.665;          // the finished floors, ground and upper

/* baked: no engine on the page (the tuning page), so the doors and windows come from the export, shut */
export async function buildHouse(scene, { baked = false } = {}) {
  const shell = await (await fetch(ASSET + 'shell.json')).json();
  const B = new Builder('in');
  const walls = buildShell(B, shell.opaque);
  if (baked) buildShell(B, shell.dynOpaque);
  ground(B, baked); upstairs(B); outside(B);
  for (const m of B.meshes()) scene.add(m);
  scene.add(glassAndWater(shell, baked), poche(walls));
  await models(scene);
  lights(scene);
}

/* ---------- the shell, from the engine (art/house-proof/tools/export_shell.mjs) ---------- */
function buildShell(B, a) {
  const S = 10, groups = {}, all = [];
  const eq = (c, k) => c.every((v, i) => Math.abs(v - k[i]) < .002);
  const A = new THREE.Vector3(), Bv = new THREE.Vector3(), C = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < a.length; i += 3 * S) {
    const mid = Math.round(a[i + 9]), col = [a[i + 6], a[i + 7], a[i + 8]];
    if (mid === 9) continue;
    A.fromArray(a, i); Bv.fromArray(a, i + S); C.fromArray(a, i + 2 * S);
    all.push(...A.toArray(), ...Bv.toArray(), ...C.toArray());
    n.subVectors(Bv, A).cross(C.clone().sub(A)).normalize();
    const cy = (A.y + Bv.y + C.y) / 3;
    let key;
    if (n.y > .9 && Math.abs(cy - 3.05) < .006) key = 'cap';                                   // the walls' tops, seen when the floor above is cut away
    else if (mid === 1) key = n.y > .9 && (cy < .2 || Math.abs(cy - Y2) < .01) ? 'oak_floor' : 'oak_clad';
    else if (mid === 8) key = 'oak';
    else if (mid === 2) key = n.y > .9 && eq(col, [.835, .808, .757]) ? 'paving' : 'concrete';
    else if (mid === 3) key = 'frame';
    else if (mid === 0) key = eq(col, [.945, .941, .922]) || eq(col, [.925, .918, .89]) ? 'plaster' : eq(col, [.227, .224, .212]) ? 'char' : 'canvas:' + col.map((v) => v.toFixed(3)).join(',');
    else key = 'plaster';
    /* which side of the walls: a face of a room is drawn with that room's lamps */
    c.copy(A).add(Bv).add(C).divideScalar(3).addScaledVector(n, .05);
    const side = key === 'cap' ? 'out' : whereAt(c.x, c.y, c.z);
    const k2 = key + '|' + side;
    (groups[k2] = groups[k2] || []).push(...A.toArray(), ...Bv.toArray(), ...C.toArray());
  }
  for (const [k2, pos] of Object.entries(groups)) {
    const [key, side] = k2.split('|');
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    boxUV(g, key === 'oak_clad');
    B.add(key === 'oak_clad' ? 'oak' : key, g, side);
  }
  return all;
}
/* the poche: where the cutaway opens a wall, its inside is filled, dark, as an architect's section is (the engine's
   own; live.js shows it while the house is cut, in the page's colours) */
function poche(pos) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.BackSide }));
  m.userData.poche = m.userData.noAO = true; m.visible = false; m.layers.set(L.OUT);
  return m;
}
function glassAndWater(d, baked) {
  const grp = new THREE.Group();
  for (const [arr, mat] of [[baked ? d.glass.concat(d.dynGlass) : d.glass, M.glass], [d.water, M.water]]) {
    const pos = []; for (let i = 0; i < arr.length; i += 10) pos.push(arr[i], arr[i + 1], arr[i + 2]);
    if (mat === M.water) for (let i = 0; i < pos.length; i += 9) {          // the water faces the sky
      const ux = pos[i + 3] - pos[i], uz = pos[i + 5] - pos[i + 2], vx = pos[i + 6] - pos[i], vz = pos[i + 8] - pos[i + 2];
      if (uz * vx - ux * vz < 0) for (let k = 0; k < 3; k++) [pos[i + 3 + k], pos[i + 6 + k]] = [pos[i + 6 + k], pos[i + 3 + k]];
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.receiveShadow = mat === M.water; m.renderOrder = mat === M.glass ? 2 : 0;
    if (mat === M.glass) { m.layers.set(L.UP); m.userData.noAO = true; }   // drawn last, over every room
    grp.add(m);
  }
  return grp;
}

/* ---------- small makers ---------- */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
/* a rod from a to b (branches, rails, cords) */
function stick(b, a, c, r, m, n = 6) {
  const d = V(c[0] - a[0], c[1] - a[1], c[2] - a[2]), len = d.length();
  const g = new THREE.CylinderGeometry(r * .7, r, len, n, 1, true);
  g.applyMatrix4(new THREE.Matrix4().compose(V((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)));
  b.custom(g, m);
}
/* a curtain of soft pleats hanging from y1 to y0 along x (at z) or along z (at x, axis 'z') */
function pleats(b, u0, u1, at, y0, y1, m, { axis = 'x', depth = .05, n = 7, hem = .02 } = {}) {
  const cols = Math.ceil(n * 10), pos = [], idx = [], w = u1 - u0;
  for (let j = 0; j <= 1; j++) for (let i = 0; i <= cols; i++) {
    const t = i / cols, u = u0 + t * w, o = Math.sin(t * n * 2 * PI) * depth / 2 + (j ? 0 : Math.sin(t * n * 4 * PI + 1) * hem);
    const y = j ? y1 : y0;
    if (axis === 'x') pos.push(u, y, at + o); else pos.push(at + o, y, u);
  }
  for (let i = 0; i < cols; i++) { const a = i, b2 = i + 1, c = i + cols + 1, d = i + cols + 2; idx.push(a, b2, d, a, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  b.custom(g.toNonIndexed(), m);
}
function rug(B, x0, z0, x1, z1, y) {
  B.piece((b) => { b.box(x0, y, z0, x1, y + .014, z1, 'rug', .01); b.box(x0 + .03, y + .014, z0 + .03, x1 - .03, y + .0145, z0 + .05, 'linen_oat'); });
}
function floorLamp(B, x, z, y, group) {
  const shade = lampMat('shade', group);
  B.piece((b) => { b.cyl(x, y, z, .14, .02, 'ink', 32); b.cyl(x, y + .02, z, .011, 1.3, 'ink', 12); b.cyl(x, y + 1.285, z, .19, .3, shade, 40, .17); });
}
function tableLamp(B, x, y, z, group, s = 1) {
  const shade = lampMat('shade', group);
  B.piece((b) => { b.cyl(x, y, z, .07 * s, .05 * s, 'ceramic', 24); b.cyl(x, y + .05 * s, z, .055 * s, .24 * s, 'ceramic', 24, .03 * s); b.cyl(x, y + .27 * s, z, .17 * s, .2 * s, shade, 40, .13 * s); });
}
/* a downlight's trim and its lit lens, flush with the ceiling at y */
function downlight(b, x, z, y, group) { b.cyl(x, y - .006, z, .05, .006, 'lacquer', 32); b.cyl(x, y - .008, z, .034, .002, lampMat('bulb', group), 24); }
/* a slim painted skirting along a wall face, from (x0, z0) to (x1, z1), stood off the face by its depth */
function skirting(b, x0, z0, x1, z1, y, nx, nz) {
  const d = .014, h = .075;
  b.box(Math.min(x0, x1 + nx * d), y, Math.min(z0, z1 + nz * d), Math.max(x0, x1 + nx * d), y + h, Math.max(z0, z1 + nz * d), 'lacquer', .002);
}

/* ---------- the ground floor ---------- */
/* ceiling lights: where, which group of lamps, whether it shines (a light is reckoned for every pixel of its floor,
   so only some of the trims light the room) and whether it casts shadows (three do) */
export const DOWN = [
  [-6.5, .45, 'living', 1, 1], [-5.5, .45, 'living', 0, 0], [-4.5, .45, 'living', 1, 0], [-6.5, 2.65, 'living', 1, 0], [-5.5, 2.65, 'living', 0, 0], [-4.5, 2.65, 'living', 1, 1],
  [-6.0, -2.75, 'living', 1, 0], [-3.6, -2.75, 'living', 0, 0], [-2.1, 1.1, 'living', 0, 0],
  [-.2, 2.9, 'dining', 1, 0], [1.9, 2.9, 'dining', 1, 0], [1.2, -1.95, 'kitchen', 1, 1],
  [4.5, -1.8, 'hall', 1, 0], [6.5, -1.8, 'hall', 0, 0], [4.5, 2.2, 'hall', 0, 0], [6.5, 2.2, 'hall', 1, 0]];
const ENGINE_DOWN = 6;           // the first six are the engine's own (its trims come with the devices)

function ground(B, baked) {
  const Y = Y0;
  /* living: a boucle sofa on a recessed plinth, sage and rust cushions, a rust throw folded on its seat; a rug; a
     stone coffee table on walnut with books and a candle; a tall vase of dried branches at the sofa's end */
  B.piece((b) => {
    b.box(-6.84, Y, -.84, -4.16, Y + .08, .14, 'ink', .006);
    b.box(-6.9, Y + .08, -.9, -4.1, .44, .2, 'boucle', .03);
    b.box(-6.9, .44, -.9, -4.1, .8, -.7, 'boucle', .05);
    b.box(-6.9, .44, -.7, -6.7, .68, .2, 'boucle', .06); b.box(-4.3, .44, -.7, -4.1, .68, .2, 'boucle', .06);
    for (let i = 0; i < 3; i++) { const x = -6.24 + i * .87;
      b.cushion(x, .53, -.24, .43, .085, .44, 'boucle', 5); b.cushion(x, .74, -.6, .43, .19, .09, 'boucle', 4.5, 9, 0, -.12); }
    b.cushion(-6.35, .74, -.36, .2, .19, .06, 'linen_sage', 3.5, 9, .3, -.25);
    b.cushion(-4.62, .73, -.36, .19, .18, .06, 'linen_rust', 3.5, 9, -.35, -.25);
    b.cushion(-4.72, .64, -.02, .3, .035, .2, 'wool_rust', 2.6, 9, .22);
    b.cushion(-4.68, .69, .0, .27, .02, .17, 'wool_rust', 2.4, 9, .28);
  });
  rug(B, -7.25, -1.25, -3.15, 2.45, Y); rug(B, 3.9, -2.6, 6.9, 3.2, Y);
  B.piece((b) => {
    b.box(-6.16, .41, .86, -4.84, .46, 1.64, 'stone', .012);
    b.box(-5.98, Y, 1.0, -5.76, .41, 1.5, 'walnut', .01); b.box(-5.24, Y, 1.0, -5.02, .41, 1.5, 'walnut', .01);
    b.box(-5.74, .46, 1.0, -5.26, .472, 1.36, 'char', .004);
    b.box(-5.1, .46, 1.24, -4.9, .49, 1.5, 'linen_rust', .003); b.box(-5.08, .49, 1.26, -4.92, .51, 1.46, 'lacquer', .003);
    b.box(-6.06, .46, 1.04, -5.78, .495, 1.4, 'book_b', .003); b.box(-6.04, .495, 1.07, -5.8, .52, 1.36, 'book_c', .003);
    b.cyl(-5.5, .472, 1.18, .04, .1, 'candle', 20); b.cyl(-5.38, .472, 1.24, .04, .065, 'candle', 20);
  });
  B.piece((b) => {
    b.cyl(-7.28, Y, -1.12, .13, .62, 'ceramic', 32, .1); b.cyl(-7.28, Y + .62, -1.12, .1, .04, 'ceramic', 24, .07);
    const r = rng(31);
    for (let i = 0; i < 7; i++) { const a = r() * 2 * PI, l = .5 + r() * .5;
      const top = [-7.28 + Math.cos(a) * (.25 + r() * .3), 1.35 + r() * .7, -1.12 + Math.sin(a) * (.2 + r() * .25)];
      stick(b, [-7.28, Y + .6, -1.12], top, .008, 'branch');
      for (let k = 0; k < 3; k++) { const t = .45 + k * .2; stick(b, [-7.28 + (top[0] + 7.28) * t, Y + .6 + (top[1] - Y - .6) * t, -1.12 + (top[2] + 1.12) * t],
        [top[0] + (r() - .5) * .3 * l, top[1] - .05 + r() * .25, top[2] + (r() - .5) * .3 * l], .004, 'branch', 4); } }
  });
  floorLamp(B, -3.72, -.72, Y, 'living'); floorLamp(B, -1.6, -3.95, Y, 'living');
  /* the painting over the cabinet: the canvas face shows the whole picture */
  B.piece((b) => { b.box(-7.68, 1.15, -.6, -7.64, 2.1, 1.1, 'walnut', .004); b.box(-7.641, 1.18, -.57, -7.632, 2.07, 1.07, 'painting'); },
    { after: (m, g) => { if (m !== 'painting') return; const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) if (n.getX(i) > .9) uv.setXY(i, (p.getZ(i) + .57) / 1.64, (p.getY(i) - 1.18) / .89); } });
  /* sheer linen at the sides of the big glass, as the engine hangs its curtains */
  B.piece((b) => {
    for (const [u0, u1] of [[-3.12, -2.42], [1.42, 2.12], [-5.3, -4.72]]) { pleats(b, u0, u1, 4.09, Y + .01, 2.98, 'sheer', { n: 5 }); b.box(u0 - .02, 2.98, 4.07, u1 + .02, 3.0, 4.11, 'ink'); }
    pleats(b, 1.55, 2.1, -7.59, Y + .01, 2.98, 'sheer', { axis: 'z', n: 4 }); b.box(-7.61, 2.98, 1.53, -7.57, 3.0, 2.12, 'ink');
  });

  /* dining: an oak table on two slab legs, a bowl, a vase of branches and two candles; six upholstered chairs; a
     linear pendant */
  B.piece((b) => {
    b.box(-.95, .885, .55, 1.95, .93, 1.65, 'oak', .01);
    b.box(-.62, Y, .74, -.54, .885, 1.46, 'oak', .006); b.box(1.54, Y, .74, 1.62, .885, 1.46, 'oak', .006);
    b.cyl(.5, .93, 1.1, .16, .06, 'ceramic', 32, .2); b.cyl(1.18, .93, 1.02, .05, .26, 'ceramic', 24, .035);
    for (const [dx, dz] of [[-.05, -.02], [.05, .01], [0, .06]]) b.cushion(.5 + dx, 1.01, 1.1 + dz, .045, .04, .04, 'fruit', 2.1, 5);
    const r = rng(37);
    for (let i = 0; i < 4; i++) { const a = r() * 2 * PI; stick(b, [1.18, 1.15, 1.02], [1.18 + Math.cos(a) * (.18 + r() * .2), 1.55 + r() * .3, 1.02 + Math.sin(a) * (.12 + r() * .15)], .006, 'branch'); }
    b.cyl(-.25, .93, 1.08, .028, .22, 'candle', 16); b.cyl(-.12, .93, 1.16, .028, .15, 'candle', 16); b.cyl(-.25, .93, 1.08, .045, .012, 'brass', 20); b.cyl(-.12, .93, 1.16, .045, .012, 'brass', 20);
  });
  const chair = (b) => {
    for (const dx of [-.18, .18]) for (const dz of [-.17, .17]) b.cyl(dx, 0, dz, .017, .44, 'oak', 12, .013);
    b.cushion(0, .47, .01, .22, .035, .21, 'linen_oat', 6);
    b.box(-.21, .6, -.22, .21, .8, -.19, 'oak', .012);
    for (const dx of [-.19, .19]) b.cyl(dx, .44, -.2, .014, .36, 'oak', 10);
  };
  for (let i = 0; i < 3; i++) { const x = -.42 + i * .92; B.piece(chair, { loc: [x, Y, .3] }); B.piece(chair, { loc: [x, Y, 1.9], yaw: PI }); }
  B.piece((b) => { b.box(-.7, 2.085, 1.06, 1.7, 2.12, 1.14, 'ink', .006); for (const x of [-.4, 1.4]) b.cyl(x, 2.12, 1.1, .003, .93, 'ink', 6);
    b.box(-.68, 2.078, 1.07, 1.68, 2.086, 1.13, lampMat('strip', 'dining')); });

  /* kitchen: a lacquered island with a quartz top, sink and hob, a board, a bowl of lemons, oil and salt; cognac
     stools; the wall of tall oak units, its oven and brass pulls */
  B.piece((b) => {
    b.box(-.3, Y, -1.52, 2.3, .26, -.88, 'ink', .004);
    b.box(-.36, .26, -1.57, 2.36, 1.01, -.83, 'lacquer', .006);
    for (let k = 0; k < 5; k++) { const x0 = -.36 + k * .544; b.box(x0 + .004, .27, -.832, x0 + .54, 1.0, -.82, 'lacquer', .004); b.box(x0 + .2, .93, -.82, x0 + .34, .945, -.805, 'brass', .002); }
    b.box(-.44, 1.01, -1.64, 2.44, 1.05, -.76, 'quartz', .006);
    b.box(.18, 1.03, -1.44, .76, 1.052, -1.0, 'ink', .01); b.box(1.28, 1.05, -1.46, 1.96, 1.056, -.96, 'glassk', .004);
    for (const [x, z] of [[1.45, -1.3], [1.79, -1.3], [1.45, -1.12], [1.79, -1.12]]) b.cyl(x, 1.056, z, .07, .001, 'ink', 32);
    b.cyl(.47, 1.05, -1.52, .014, .28, 'brass', 12); b.box(.46, 1.31, -1.53, .48, 1.33, -1.3, 'brass', .004);
    b.box(-.36, 1.05, -1.5, .02, 1.07, -1.22, 'walnut', .006); b.cyl(-.18, 1.05, -.98, .14, .06, 'ceramic', 32, .17);
    for (const [dx, dz] of [[-.05, -.02], [.05, .01], [0, .06]]) b.cushion(-.18 + dx, 1.13, -.98 + dz, .04, .035, .035, 'fruit', 2.1, 5);
    b.cyl(2.18, 1.05, -1.48, .036, .27, 'glassk', 20); b.cyl(2.18, 1.32, -1.48, .012, .05, 'glassk', 12);
    b.cyl(2.08, 1.05, -1.4, .03, .12, 'ceramic', 20); b.cyl(2.08, 1.17, -1.4, .02, .03, 'walnut', 16);
  });
  const stool = (b) => { b.cushion(0, .68, 0, .175, .03, .175, 'leather', 3.2);
    for (let a = 0; a < 4; a++) { const t = a * PI / 2 + PI / 4; b.cyl(.12 * Math.cos(t), 0, .12 * Math.sin(t), .011, .66, 'ink', 8); }
    b.cyl(0, .26, 0, .125, .012, 'ink', 24, .125); };
  for (const x of [.1, 1.0, 1.9]) B.piece(stool, { loc: [x, Y, -.56] });
  B.piece((b) => {
    for (const x of [.3, 1.2, 2.1]) b.box(x - .004, .2, -2.204, x + .004, 3.0, -2.198, 'char');
    b.box(-.47, .98, -2.21, .2, 1.64, -2.19, 'glassk', .006); b.box(-.42, 1.66, -2.22, .15, 1.675, -2.2, 'brass', .004);
    for (const x of [.74, 1.65]) b.box(x - .007, 1.0, -2.24, x + .007, 1.5, -2.2, 'brass', .004);
    for (const x of [-.55, .25]) b.box(x, 2.38, -2.21, x + .5, 2.4, -2.19, 'brass', .002);
  });

  /* hall: an oak bench with a linen cushion under a peg rail and two coats; on the console (part of the shell) a
     lamp; a round mirror beside the canvas */
  B.piece((b) => { b.box(7.2, Y, 1.2, 7.68, .52, 3.6, 'oak', .008); b.cushion(7.44, .56, 2.4, .22, .04, 1.18, 'linen_oat', 6);
    b.box(7.64, 1.74, 1.7, 7.68, 1.78, 3.3, 'oak', .004);
    for (const z of [1.9, 2.5, 3.1]) b.cyl(7.62, 1.76, z, .012, .06, 'oak', 10);
    b.cushion(7.55, 1.36, 2.5, .07, .4, .17, 'linen_sage', 3, 9); b.cushion(7.56, 1.42, 3.1, .06, .34, .14, 'cushion_out', 3, 9); });
  tableLamp(B, 4.82, .93, -3.94, 'hall', .9);

  /* the reading corner: a side table with books */
  B.piece((b) => {
    b.cyl(-3.05, Y, -3.75, .16, .02, 'walnut', 32); b.cyl(-3.05, Y + .02, -3.75, .03, .46, 'walnut', 16); b.cyl(-3.05, .645, -3.75, .24, .03, 'walnut', 40);
    b.box(-3.17, .675, -3.86, -2.95, .705, -3.66, 'book_a', .003); b.box(-3.15, .705, -3.84, -2.97, .725, -3.68, 'book_c', .003);
  });
  /* an oak shelf against the partition: books and a few pots */
  shelf(B, 2.93, 3.25, -.1, 1.5, Y, 2.15, 4, 'x');

  /* skirtings round the rooms, and the ceiling's lights (the engine brings the trims of its own six) */
  B.piece((b) => {
    for (const [x0, x1] of [[-7.68, -6.4], [-1, -.6], [3.4, 7.68]]) skirting(b, x0, -4.18, x1, -4.18, Y, 0, 1);
    for (const [x0, x1] of [[-4.6, -3.2], [2.2, 3.4], [3.4, 4.6], [6, 7.68]]) skirting(b, x0, 4.18, x1, 4.18, Y, 0, -1);
    skirting(b, -7.68, -4.18, -7.68, 1.5, Y, 1, 0); skirting(b, 7.68, -4.18, 7.68, 4.18, Y, -1, 0);
    skirting(b, 3.25, -2.2, 3.25, 1.6, Y, -1, 0); skirting(b, 3.4, -4.18, 3.4, 1.6, Y, 1, 0);
    DOWN.forEach(([x, z, g], i) => { if (baked || i >= ENGINE_DOWN) downlight(b, x, z, 3.05, g); });
  });
}
function shelf(B, x0, x1, z0, z1, y, top, seed, axis) {
  B.piece((b) => {
    const r = rng(seed), books = ['book_a', 'book_b', 'book_c', 'book_d', 'book_e'];
    for (const z of [z0, z1 - .03]) b.box(x0, y, z, x1, y + top, z + .03, 'oak', .003);
    const levels = []; for (let k = 0; k < 5; k++) levels.push(y + k * (top - .03) / 4);
    for (const ly of levels) b.box(x0, ly, z0, x1, ly + .03, z1, 'oak', .003);
    let bi = 0;
    for (const ly of levels.slice(0, 4)) {
      let z = z0 + .06; const y0 = ly + .03;
      while (z < z1 - .25) {
        if (r() < .22) { b.cyl((x0 + x1) / 2, y0, z + .09, .07, .12 + r() * .08, r() < .5 ? 'ceramic' : 'terracotta', 20, .05); z += .24; continue; }
        if (r() < .12) { for (let k = 0; k < 3; k++) b.box(x0 + .03, y0 + k * .03, z, x0 + .26, y0 + k * .03 + .028, z + .2, books[bi++ % 5], .002); z += .28; continue; }
        const n = 4 + Math.floor(r() * 6);
        for (let k = 0; k < n; k++) { const t = .025 + r() * .02, h = .2 + r() * .12; b.box(x0 + .03, y0, z, x0 + .2 + r() * .06, y0 + Math.min(h, (top - .03) / 4 - .04), z + t, books[bi++ % 5], .002); z += t + .002; }
        z += .08 + r() * .12;
      }
    }
  });
}

/* ---------- upstairs: the bedroom (a low oak bed against an oak headboard wall, dressed; a bench at its foot; the
   far nightstand and its lamp; a reading chair by the west window; a paper lantern) and the landing (a desk under
   the north window, shelves of books on the bedroom wall, a lounge chair and a lamp to read by). The layout is the
   engine's (furnish, in house-scene.js): its close-ups look at the switch on the headboard and at the curtains. */
function upstairs(B) {
  const Y = Y2;
  B.where = 'up';
  rug(B, -7.9, -1.45, -4.0, 1.7, Y);
  B.piece((b) => {
    b.box(-8.0, 3.65, -1.9, -4.05, 4.75, -1.7, 'oak', .004);
    for (let x = -7.6; x < -4.2; x += .65) b.box(x - .003, 3.7, -1.701, x + .003, 4.74, -1.698, 'char');
    b.box(-6.72, Y, -1.7, -4.78, 3.88, .56, 'oak', .01); b.box(-6.68, Y, -1.66, -4.82, Y + .05, .52, 'ink', .004);
    b.box(-6.66, 3.88, -1.68, -4.84, 4.1, .5, 'sheet', .05);
    b.cushion(-5.75, 4.135, -.2, .97, .05, .77, 'duvet', 3.2, 12);
    b.cushion(-5.75, 4.2, -.86, .96, .02, .12, 'sheet', 3, 9);
    b.cushion(-6.2, 4.2, -1.42, .38, .085, .2, 'sheet', 2.8, 10, 0, -.35); b.cushion(-5.3, 4.2, -1.42, .38, .085, .2, 'sheet', 2.8, 10, 0, -.35);
    b.cushion(-6.05, 4.26, -1.2, .22, .14, .05, 'linen_sage', 3, 9, .05, -.3); b.cushion(-5.45, 4.26, -1.2, .22, .14, .05, 'linen_oat', 3, 9, -.05, -.3);
    b.cushion(-5.75, 4.19, .26, .99, .025, .22, 'wool_rust', 2.6, 12);
    b.box(-6.4, 4.06, .78, -5.1, 4.11, 1.16, 'oak', .006); for (const x of [-6.34, -5.16]) for (const z of [.82, 1.12]) b.box(x - .02, Y, z - .02, x + .02, 4.06, z + .02, 'ink', .003);
    b.box(-5.95, 4.11, .84, -5.55, 4.17, 1.1, 'book_d', .003);
  });
  B.piece((b) => {                              // the far nightstand
    b.box(-4.62, Y, -1.62, -4.12, 4.12, -1.14, 'oak', .006); b.box(-4.58, 3.9, -1.141, -4.16, 3.91, -1.138, 'char');
    b.box(-4.56, 4.12, -1.6, -4.4, 4.14, -1.36, 'book_e', .002);
  });
  tableLamp(B, -4.3, 4.12, -1.4, 'bed', .85);
  B.piece((b) => {                              // the reading chair's table, and the wardrobe's pulls
    b.cyl(-8.5, Y, 2.2, .16, .02, 'ink', 24); b.cyl(-8.5, Y + .02, 2.2, .012, .46, 'ink', 8); b.cyl(-8.5, 4.145, 2.2, .19, .026, 'oak', 32);
    b.cyl(-8.45, 4.171, 2.15, .045, .09, 'ceramic', 16);
    for (const z of [-2.52]) for (const x of [-8.7, -8.1]) b.box(x - .006, 4.6, z - .02, x + .006, 5.0, z, 'brass', .002);
  });
  B.piece((b) => {                              // the paper lantern and its cord
    b.sphere(-5.75, 5.62, -.2, .3, lampMat('paper', 'lantern'), 32, 20, .92);
    for (let i = -3; i <= 3; i++) b.cyl(-5.75, 5.62 + i * .075, -.2, Math.sqrt(Math.max(0, .09 - (i * .075 / .92) ** 2)) + .002, .004, 'lacquer', 32);
    b.cyl(-5.75, 5.9, -.2, .003, .4, 'ink', 6); b.cyl(-5.75, 6.27, -.2, .05, .03, 'lacquer', 24);
  });

  /* the landing */
  rug(B, -2.3, .2, .7, 2.3, Y);
  B.piece((b) => {
    b.box(-2.9, 4.36, -3.22, -.9, 4.4, -2.5, 'oak', .006);
    for (const x of [-2.84, -.98]) b.box(x, Y, -3.2, x + .04, 4.36, -2.54, 'ink', .003);
    b.box(-2.05, 4.4, -3.0, -1.71, 4.412, -2.77, 'alu', .004); b.box(-2.05, 4.412, -3.012, -1.71, 4.63, -3.0, 'glassk', .002);
    b.cyl(-1.2, 4.4, -2.95, .06, .012, 'ink', 20); b.cyl(-1.2, 4.412, -2.95, .008, .3, 'ink', 8); b.cyl(-1.2, 4.7, -2.95, .075, .09, lampMat('shade', 'landing'), 24, .05);
    b.box(-2.6, 4.4, -3.1, -2.36, 4.43, -2.88, 'book_a', .003); b.cyl(-2.55, 4.43, -2.75, .04, .1, 'ceramic', 16);
  });
  const chair = (b) => {
    for (const dx of [-.18, .18]) for (const dz of [-.17, .17]) b.cyl(dx, 0, dz, .017, .45, 'oak', 12, .013);
    b.cushion(0, .48, .01, .22, .035, .21, 'linen_sage', 6);
    b.box(-.21, .62, -.22, .21, .84, -.19, 'oak', .012);
    for (const dx of [-.19, .19]) b.cyl(dx, .45, -.2, .014, .38, 'oak', 10);
  };
  B.piece(chair, { loc: [-1.9, Y, -2.2], yaw: PI });
  shelf(B, -3.45, -3.13, -2.33, -.27, Y, 1.95, 9, 'x');
  floorLamp(B, -.35, .55, Y, 'landing');
  /* skirtings */
  B.piece((b) => {
    skirting(b, -9.28, -3.28, -3.6, -3.28, Y, 0, 1); skirting(b, -3.45, -3.28, 2.08, -3.28, Y, 0, 1);
    skirting(b, -9.28, -3.28, -9.28, 5.28, Y, 1, 0); skirting(b, -3.6, -3.28, -3.6, 3, Y, -1, 0); skirting(b, -3.45, -3.28, -3.45, 3, Y, 1, 0);
    skirting(b, -9.28, 5.28, 2.08, 5.28, Y, 0, -1);
  });
  B.where = 'in';
}

/* ---------- outside: the terraces' furniture, and the details of the shell (the engine's villaDetail): aluminium
   copings and sills, the downpipe, the gravel margin where the house meets its beds ---------- */
function outside(B) {
  const was = B.where; B.where = 'out';
  B.piece((b) => {
    const x0 = -6.5, x1 = -4.3, z0 = 6.3, z1 = 7.2, y = .13;
    b.box(x0, y + .71, z0, x1, y + .75, z1, 'teak', .006);
    for (const x of [x0 + .08, x1 - .13]) for (const z of [z0 + .08, z1 - .13]) b.box(x, y, z, x + .05, y + .71, z + .05, 'frame', .004);
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {
      const cx = x0 + .37 + i * .73, cz = s < 0 ? z0 - .34 : z1 + .34, bz = s < 0 ? cz - .23 : cz + .2;
      for (const dx of [-.19, .16]) for (const dz of [-.19, .16]) b.box(cx + dx, y, cz + dz, cx + dx + .03, y + .42, cz + dz + .03, 'frame', .003);
      b.cushion(cx, y + .45, cz, .21, .035, .21, 'cushion_out', 6);
      b.box(cx - .21, y + .46, bz, cx + .21, y + .86, bz + .03, 'frame', .004);
    }
    b.cyl(-5.4, y + .75, 6.75, .12, .05, 'ceramic', 32, .15); b.cyl(-5.9, y + .75, 6.7, .03, .14, 'candle', 16);
  });
  B.piece((b) => {
    for (const x of [-11.05, -10.05]) { const z0 = 5.7, z1 = 7.75, y = .13;
      b.box(x, y, z0, x + .7, y + .3, z1, 'teak', .01);
      b.cushion(x + .35, y + .35, z0 + 1.2, .32, .05, .55, 'cushion_out', 6);
      b.cushion(x + .35, y + .58, z0 + .3, .32, .26, .05, 'cushion_out', 6, 9, 0, -.7); }
    b.box(-10.72, .13, 7.9, -10.38, .5, 8.24, 'teak', .008);
  });
  /* the roof terrace: two lounge chairs, a low table, a planter (its shrub grows in garden.js) */
  B.piece((b) => {
    for (const x of [4.3, 5.75]) { const y = 3.62, z0 = 2.3, z1 = 3.1;
      b.box(x, y, z0, x + .8, y + .3, z1, 'teak', .008);
      b.cushion(x + .4, y + .36, z0 + .45, .36, .05, .33, 'cushion_out', 6);
      b.cushion(x + .4, y + .55, z0 + .1, .36, .2, .05, 'cushion_out', 6, 9, 0, -.28); }
    b.box(5.2, 3.62, 3.45, 5.75, 3.95, 3.95, 'teak', .01); b.cyl(5.47, 3.95, 3.7, .08, .1, 'ceramic', 24, .06);
    b.box(6.55, 3.62, 3.72, 7.82, 4.12, 4.32, 'concrete', .01); b.box(6.6, 4.1, 3.77, 7.77, 4.11, 4.27, 'mulch');
  });
  B.piece((b) => {
    const AL = 'alu', box = (a, c, d, e, f, g) => b.box(a, c, d, e, f, g, AL, .003);
    { const y = 6.6, d = .36, x0 = -9.6, x1 = 2.4, z0 = -3.6, z1 = 5.6;
      box(x0 - .03, y, z0 - .03, x1 + .03, y + .045, z0 + d); box(x0 - .03, y, z1 - d, x1 + .03, y + .045, z1 + .03);
      box(x0 - .03, y, z0 + d, x0 + d, y + .045, z1 - d); box(x1 - d, y, z0 + d, x1 + .03, y + .045, z1 - d); }
    box(-8.03, 3.35, -4.53, 2.4, 3.395, -4.2); box(-8.03, 3.35, -4.2, -7.7, 3.395, -3.6);
    box(2.4, 3.6, 4.4, 8.02, 3.69, 4.52); box(7.9, 3.6, -4.52, 8.02, 3.69, 4.4); box(2.4, 3.6, -4.52, 7.9, 3.69, -4.4);
    box(-8.04, 4.565, 5.6, -1.96, 4.6, 5.67); box(-6.64, 4.565, -3.67, -.56, 4.6, -3.6);
    box(8, 1.665, -2.74, 8.07, 1.7, 1.34); box(-9.67, 4.015, 1.76, -9.6, 4.05, 4.44); box(-8.07, 1.115, -3.04, -8, 1.15, -.96);
    b.cyl(8.05, .15, -4.38, .04, 3.2, AL, 16); box(7.99, 3.3, -4.45, 8.13, 3.46, -4.31);
    for (const [x0, z0, x1, z1] of [[-8.45, -4.95, 8.45, -4.5], [8, -4.5, 8.45, 4.3], [-8.45, -4.5, -8, .8]]) b.box(x0, 0, z0, x1, .036, z1, 'gravel', .004);
  });
  B.where = was;
}

/* ---------- Poly Haven models, as they come ---------- */
const gltf = new GLTFLoader();
export const loadModel = (name) => gltf.loadAsync(`${ASSET}models/${name}/${name}.gltf`);
async function models(scene) {
  const put = async (name, loc, yaw = 0, s = 1, fix) => {
    const g = (await loadModel(name)).scene; g.position.set(...loc); g.rotation.y = yaw; g.scale.setScalar(s);
    const layer = LAYER[whereAt(loc[0], loc[1] + .1, loc[2])];
    g.traverse((o) => { o.layers.set(layer); if (o.isMesh) { o.castShadow = o.receiveShadow = true; if (layer !== L.OUT) o.material.userData.inside = true; if (fix) fix(o); } });
    scene.add(g); return g;
  };
  const leafy = (o) => { const m = o.material; if (m.map && (m.transparent || m.alphaTest)) { m.alphaTest = .45; m.transparent = false; m.side = THREE.DoubleSide; o.userData.noAO = true; } };
  const glow = (o) => { if (/globe/i.test(o.material.name)) { o.material = o.material.clone(); o.material.emissive = new THREE.Color().setRGB(1, .82, .58, THREE.LinearSRGBColorSpace);
    o.material.emissiveIntensity = 10; Object.assign(o.material.userData, { group: 'kitchen', base: 10, inside: true }); o.castShadow = false; } };
  await Promise.all([
    put('mid_century_lounge_chair', [-3.0, Y0, .9], -PI / 2), put('mid_century_lounge_chair', [-2.3, Y0, -3.3], .55),
    put('modern_wooden_cabinet', [-7.42, Y0, .25], PI / 2), put('ceramic_vase_01', [-7.42, Y0 + .68, -.55], 0, .9),
    put('potted_plant_04', [-7.42, Y0 + .68, .45], 0, 1.2, leafy), put('potted_plant_02', [-7.1, Y0, 3.45], .6, 1.55, leafy),
    put('potted_plant_02', [7.2, Y0, -3.62], 2.2, 1.35, leafy),
    ...[.1, 1.0, 1.9].map((x) => put('modern_ceiling_lamp_01', [x, 1.72, -1.2], 0, .72, glow)),
    /* upstairs */
    put('mid_century_lounge_chair', [-8.55, Y2, 3.1], PI / 2 + .35), put('mid_century_lounge_chair', [-1.15, Y2, 1.3], -PI * .62),
    put('potted_plant_02', [-4.15, Y2, 4.6], 1.1, 1.3, leafy), put('potted_plant_04', [1.55, Y2, 4.75], .4, 1.6, leafy),
  ]);
  const B = new Builder('in');
  B.piece((b) => { for (const x of [.1, 1.0, 1.9]) b.cyl(x, 2.38, -1.2, .003, .67, 'ink', 6); });
  for (const m of B.meshes()) scene.add(m);
}

/* ---------- the lamps ----------
   Each is tagged with its group (userData.group) and its full intensity (userData.base): live.js sets each group as
   the story's switches say. Intensities follow the Blender lamps they replaced: a point or spot of P watts is
   P / 4pi candela here. */
const cd = (w) => w / (4 * PI);
function lights(scene) {
  const tag = (l, group, layer) => { l.userData.group = group; l.userData.base = l.intensity; l.userData.outdoor = layer === L.OUT; l.layers.set(layer); scene.add(l); if (l.target) scene.add(l.target); return l; };
  const spot = (x, y, z, w, cone, group, layer, { shadow = 0, to = [x, y - 1, z], dist = 9, pen = .9, color = WARM, size = 1024 } = {}) => {
    const l = new THREE.SpotLight(color, cd(w), dist, cone / 2 * PI / 180, pen, 2); l.position.set(x, y, z); l.target.position.set(...to);
    if (shadow) { l.castShadow = true; l.shadow.mapSize.set(size, size); l.shadow.bias = -.0004; l.shadow.normalBias = .02; l.shadow.radius = 4; l.shadow.camera.near = .1; l.shadow.camera.layers.set(shadow); }
    return tag(l, group, layer);
  };
  const point = (x, y, z, w, group, layer, dist = 7, color = WARM) => tag(new THREE.PointLight(color, cd(w), dist, 2), group, layer).position.set(x, y, z);
  const IN = L.LAMP_IN, UP = L.LAMP_UP;

  /* the ground floor: ceiling lights in defined pools, floor and table lamps, the pendants, the light the rooms
     throw back at themselves (a warm fill from above and below, as the lamps are on) */
  for (const [x, z, g, on, sh] of DOWN) if (on) spot(x, 3.0, z, 105, 100, g, IN, { shadow: sh ? L.IN : 0 });
  const bounce = (layer, group) => tag(new THREE.HemisphereLight(lin(1, .8, .6), lin(.75, .5, .3), .18), group, layer);
  bounce(IN, 'bounceIn'); bounce(UP, 'bounceUp');
  point(-3.72, 1.6, -.72, 30, 'living', IN); point(-1.6, 1.6, -3.95, 26, 'living', IN);
  point(4.82, 1.15, -3.94, 14, 'hall', IN, 5);
  point(1.0, 1.86, -1.2, 36, 'kitchen', IN, 6);                  // the three pendants, as one
  spot(.5, 2.0, 1.1, 70, 150, 'dining', IN, { to: [.5, 0, 1.1], dist: 6, pen: 1 });   // the linear pendant, down

  /* upstairs: the bedside lamps, the lantern over the bed (its light down onto the bed casts shadows), the landing's
     floor lamp and desk lamp */
  point(-7.61, 4.42, -1.39, 16, 'bed', UP, 5); point(-4.3, 4.36, -1.4, 14, 'bed', UP, 5);
  spot(-5.75, 5.42, -.2, 40, 130, 'lantern', UP, { shadow: L.UP, pen: 1, dist: 7 }); point(-5.75, 5.75, -.2, 10, 'lantern', UP, 5);
  point(-.35, 4.98, .55, 30, 'landing', UP); point(-1.2, 4.7, -2.95, 8, 'landing', UP, 4);

  /* daylight in through the glass: the sky beyond the big south glazing of each floor a broad soft light from well
     outside it, into the room, and the sky through every other opening a fill from above and the side (set by the
     time of day in live.js). Area lights would be truer, at four times the cost of these. */
  const SKYC = lin(.75, .85, 1);
  spot(-2.9, 3.2, 10.5, 2600, 120, 'dayIn', IN, { to: [-2.9, .4, -1.5], dist: 24, pen: 1, color: SKYC });
  spot(-3.6, 6.4, 11.5, 2200, 110, 'dayUp', UP, { to: [-3.6, 3.9, -1.5], dist: 24, pen: 1, color: SKYC });
  for (const [layer, group] of [[IN, 'dayIn'], [UP, 'dayUp']]) tag(new THREE.HemisphereLight(lin(.72, .8, .9), lin(.5, .44, .36), .32), group, layer);

  /* outdoors: the porch light, and the rooms' light falling out through the glass onto the terrace and the beds
     (each with the lamps of the room it comes from). Few, as every one of them is reckoned for every leaf in the
     garden; the soffit's downlights are pools of light on the terrace instead (soffitPools) */
  spot(5.3, 2.84, 5.2, 30, 100, 'porch', L.OUT, { to: [5.3, 0, 5.4], dist: 10 });
  spot(-5.2, 2.2, 3.6, 70, 120, 'spillLiving', L.OUT, { to: [-5.2, 0, 7.5], dist: 13, pen: 1 });
  spot(.8, 2.2, 3.6, 60, 120, 'spillDining', L.OUT, { to: [.8, 0, 7.5], dist: 13, pen: 1 });
  spot(.5, 2.2, -3.6, 40, 130, 'spillHall', L.OUT, { to: [.5, 0, -7.0], dist: 13, pen: 1 });
  spot(-5, 5.2, 4.9, 30, 110, 'spillBed', L.OUT, { to: [-5, 0, 10], dist: 14, pen: 1 });
  soffitPools(scene);
}
/* the soffit's downlights: a soft pool of light on the terrace under each, as the engine's are */
function soffitPools(scene) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,196,132,1)'); g.addColorStop(.25, 'rgba(255,186,120,.62)'); g.addColorStop(.6, 'rgba(255,176,108,.14)'); g.addColorStop(1, 'rgba(255,170,100,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2 });
  Object.assign(mat.userData, { group: 'soffit', base: .2 });
  const dl = []; for (let x2 = -8.9; x2 < 2.2; x2 += 1.85) dl.push([x2, 5.05]); for (let z = 3.2; z > 1; z -= 1.9) dl.push([-8.8, z]);
  for (const [px, pz] of dl) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), mat); m.rotation.x = -PI / 2; m.position.set(px, .152, pz + .2);
    m.renderOrder = 1; m.userData.noAO = true; scene.add(m); }
}
