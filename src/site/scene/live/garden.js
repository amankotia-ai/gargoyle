/* The garden and what lies around it: the lawn, the planted beds and the slatted fence of the plot; beyond the fence
   the neighbours' trees and hedges, so the house sits in a planted street and not on an empty field; the garden's
   lights. The beds use Poly Haven's leafy plants (CC0), instanced; the trees and hedges are grown in code
   (foliage.js). */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { M, Builder, rng, PI, tex } from './kit.js';
import { loadModel } from './house.js';
import { leafTexture, leafMaterial, cardMesh, grow, bush, barkMaterial, treeFade } from './foliage.js';

export const LOT = { x0: -14.5, x1: 12.6, z0: -8.8, z1: 17.5 };

/* engine: the engine is on the page, and brings the path lights' posts (devices.js); the garden lays only their
   pools. Returns trees, whose fade(camera) clears the trees that stand between the camera and the house. */
export async function buildGarden(scene, { engine = false } = {}) {
  lawn(scene);
  fenceAndBeds(scene, engine);
  await beds(scene);
  const trees = surroundings(scene);
  lights(scene, trees);
  return { trees: treeFade(trees) };
}

/* ---------- the lawn: the grass texture, with the slow patchiness of a real lawn laid over it ---------- */
const NOISE = `
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return vn(p) * .55 + vn(p * 2.03) * .28 + vn(p * 4.1) * .17; }`;
function patchy(mat, k = 1) {
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vGround;')
      .replace('#include <fog_vertex>', '#include <fog_vertex>\nvGround = (modelMatrix * vec4(transformed, 1.)).xz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vGround;' + NOISE)
      .replace('#include <map_fragment>', `#include <map_fragment>
        { float a = fbm(vGround / 7.), b = fbm(vGround / 1.8 + 3.1);
          diffuseColor.rgb *= mix(1., .72 + .5 * a, ${k.toFixed(2)});
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.18, 1.08, .72), ${k.toFixed(2)} * smoothstep(.55, .85, b) * .6); }`);
  };
}
function lawn(scene) {
  const g = new THREE.PlaneGeometry(140, 140); g.rotateX(-PI / 2);
  const uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getZ(i));
  /* the lawn texture, at 2 m a tile */
  const mat = M.lawn = new THREE.MeshStandardMaterial({ map: tex('lawn', 2), normalMap: tex('lawn_nor', 2, false), normalScale: new THREE.Vector2(.8, .8), roughness: .95 });
  patchy(mat, 1);
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.position.y = -.002; m.name = 'lawn';
  scene.add(m);
}

/* ---------- the plot: its fence (teak slats on dark rails) on three sides and the beds along it ---------- */
function fenceAndBeds(scene, engine) {
  const B = new Builder(), { x0, x1, z0, z1 } = LOT;
  B.piece((b) => {
    for (let x = x0; x < x1 - .1; x += .112) b.box(x, 0, z0, x + .09, 1.8, z0 + .035, 'teak');
    for (let z = z0; z < z1; z += .112) { b.box(x1 - .035, 0, z, x1, 1.8, z + .09, 'teak'); b.box(x0, 0, z, x0 + .035, 1.8, z + .09, 'teak'); }
    for (const y of [.3, 1.45]) {
      b.box(x0, y, z0 + .035, x1 - .035, y + .08, z0 + .08, 'frame'); b.box(x1 - .08, y, z0, x1 - .035, y + .08, z1, 'frame');
      b.box(x0 + .035, y, z0, x0 + .08, y + .08, z1, 'frame');
    }
  }, { swap: true });
  B.piece((b) => {
    b.box(-8.4, 0, -6.3, 8.4, .03, -4.5, 'mulch', .01); b.box(8.0, 0, -4.5, 9.9, .03, 4.3, 'mulch', .01);
    b.box(-9.9, 0, -4.5, -8.0, .03, .8, 'mulch', .01); b.box(-11.4, 0, 8.4, 3.4, .03, 9.6, 'mulch', .01);
    b.box(x0, 0, z0 + .08, x1 - .08, .03, z0 + 1.5, 'mulch', .01); b.box(x1 - 1.5, 0, z0 + 1.5, x1 - .08, .03, z1, 'mulch', .01);
    b.box(x0 + .08, 0, z0 + 1.5, x0 + 1.5, .03, z1, 'mulch', .01);
  });
  /* path lights: dark bollards with a lit head, house to gate (the engine's own, when it is on the page) */
  if (!engine) B.piece((b) => { for (const [x, z] of BOLL) { b.cyl(x, 0, z, .055, .56, 'frame', 16); b.cyl(x, .56, z, .05, .05, 'bulb', 16); } });
  for (const m of B.meshes()) scene.add(m);
}
export const BOLL = [7.9, 10.4, 12.9, 15.4].flatMap((z) => [[4.15, z], [6.45, z]]);

/* ---------- the beds, planted with Poly Haven's leafy species ---------- */
async function variants(name) {
  const root = (await loadModel(name)).scene; root.updateMatrixWorld(true);
  const groups = {};
  /* a model's variants are its nodes named ..._a, ..._b (pachira's bark_a and leaves_a are one plant) */
  const letter = (o) => { for (let p = o; p; p = p.parent) { const t = /_([a-z])$/.exec(p.name); if (t) return t[1]; } return 'a'; };
  root.traverse((o) => { if (o.isMesh) { const key = letter(o); (groups[key] = groups[key] || []).push(o); } });
  return Object.values(groups).map((meshes) => {
    const box = new THREE.Box3(); meshes.forEach((m) => box.expandByObject(m));
    const base = new THREE.Matrix4().makeTranslation(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
    const parts = meshes.map((m) => {
      const mat = m.material; if (mat.map) { mat.alphaTest = .45; mat.transparent = false; mat.side = THREE.DoubleSide; }
      return { geo: m.geometry, mat, m: base.clone().multiply(m.matrixWorld) };
    });
    return { parts, h: box.max.y - box.min.y, list: [] };
  });
}
async function beds(scene) {
  const names = ['anthurium_botany_01', 'calathea_orbifolia_01', 'shrub_03', 'fern_02', 'pachira_aquatica_01'];
  const SP = Object.fromEntries(await Promise.all(names.map(async (n) => [n, await variants(n)])));
  const tall = SP.pachira_aquatica_01.filter((v) => v.h > 1.2);
  const r = rng(11);
  const plant = (v, x, z, height) => v.list.push({ x, z, k: height / Math.max(v.h, .05) * (.85 + r() * .3), yaw: r() * 2 * PI });
  const MIX = [['anthurium_botany_01', 1.0, .34], ['calathea_orbifolia_01', .8, .26], ['fern_02', .7, .22], ['shrub_03', .9, .18]];
  const pick = () => { let t = r(); for (const [n, h, w] of MIX) { if (t < w) return [SP[n][Math.floor(r() * SP[n].length)], h]; t -= w; } return [SP.anthurium_botany_01[0], 1]; };
  const fill = (x0, z0, x1, z1, gap, tall = 1) => {
    const nx = Math.max(1, Math.floor((x1 - x0) / gap)), nz = Math.max(1, Math.floor((z1 - z0) / gap));
    for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
      const x = x0 + (a + .5) * (x1 - x0) / nx + (r() - .5) * .6 * gap, z = z0 + (b + .5) * (z1 - z0) / nz + (r() - .5) * .6 * gap;
      const [v, h] = pick(); plant(v, x, z, h * tall * (.8 + r() * .4));
    }
  };
  const { x0, x1, z0, z1 } = LOT;
  fill(-8.3, -6.2, 8.3, -4.6, .95); fill(8.1, -4.4, 9.8, 4.2, .95); fill(-9.8, -4.4, -8.1, .7, .95);
  fill(-11.3, 8.5, 3.3, 9.5, .9, .8);
  fill(x0 + .2, z0 + .2, x1 - .2, z0 + 1.45, 1.15, 1.5); fill(x1 - 1.45, z0 + 1.5, x1 - .2, z1 - .2, 1.15, 1.5);
  fill(x0 + .2, z0 + 1.5, x0 + 1.45, z1 - .2, 1.15, 1.5);
  for (const [x, z] of [[-4.0, -7.6], [3.6, -7.7], [11.4, 3.2]]) plant(tall[Math.floor(r() * tall.length)], x, z, 2.8 + r() * .6);
  /* each variant's parts, instanced over its plantings */
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
  for (const v of Object.values(SP).flat()) {
    if (!v.list.length) continue;
    for (const p of v.parts) {
      const im = new THREE.InstancedMesh(p.geo, p.mat, v.list.length);
      v.list.forEach((s, i) => { q.setFromAxisAngle(Y, s.yaw); m4.compose(new THREE.Vector3(s.x, .02, s.z), q, new THREE.Vector3(s.k, s.k, s.k)); im.setMatrixAt(i, m4.multiply(p.m)); });
      im.castShadow = im.receiveShadow = true; im.userData.noAO = true; im.computeBoundingSphere();
      scene.add(im);
    }
  }
}

/* ---------- around the plot: the neighbours' trees, hedges along their side of the fence, a few trees of our own ---------- */
function surroundings(scene) {
  const r = rng(7), { x0, x1, z0, z1 } = LOT;
  const tex = leafTexture(rng(3)), texDark = leafTexture(rng(5), { light: [10, 24], hue: [95, 140] }), texHedge = leafTexture(rng(9), { leaves: 60, light: [12, 28], broad: .8 });
  const wood = [], crowns = [], dark = [], hedge = [], trees = [];
  const inside = (x, z, pad = 0) => x > x0 - pad && x < x1 + pad && z > z0 - pad && z < z1 + pad;
  /* a belt of trees all round, from the fence out into the dark; the page's fade takes the farthest */
  const place = (x, z, h) => { const crown = .5 + r() * .25, t = grow(r, x, z, h, { crown, cardSize: 1.0 + r() * .5, tint: .9 + r() * .2 }), id = trees.length + 1;
    t.wood.setAttribute('aTree', new THREE.Float32BufferAttribute(new Float32Array(t.wood.attributes.position.count).fill(id), 1));
    for (const c of t.cards) c.tree = id;
    wood.push(t.wood); (r() < .45 ? dark : crowns).push(...t.cards); trees.push([x, z, h, h * crown * 1.3]); };
  /* where a tree stands as the camera sees it: s, how far past the house (negative: between the camera and the
     house); q, how far to the right. Tall trees stand only past the house or at the sides of the frame */
  const view = (x, z) => [(x + .9) * .766 - (z - .3) * .643, (x + .9) * .643 + (z - .3) * .766];
  for (let x = -46; x < 46; x += 4.2) for (let z = -40; z < 46; z += 4.2) {
    const px = x + (r() - .5) * 3.4, pz = z + (r() - .5) * 3.4;
    if (inside(px, pz, 2.2)) continue;
    const dc = Math.hypot(px + .9, pz - .3); if (dc > 36) continue;
    if (r() < .18) continue;                                   // clearings: gardens are not forests
    const [s, q] = view(px, pz);
    if (s < 2 && q > -24 && q < 22) { if (r() < .6) hedge.push(...bush(r, px, pz, 1 + r() * 1.2, 1.8 + r() * 1.4, { cardSize: .6 })); continue; }
    place(px, pz, (s < 6 ? 5 : 6.5) + r() * 4.5);
  }
  /* our own trees, behind the house and by the gate */
  for (const [x, z, h] of [[10.6, -6.6, 7.2], [-6.2, -7.4, 6.4], [9.8, 12.6, 6.0]]) place(x, z, h);
  /* hedges along the neighbours' side of the fence, and shrubs under their trees */
  const hedgeRun = (ax, az, bx, bz) => { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 1.3);
    for (let i = 0; i <= n; i++) { const t = i / n; hedge.push(...bush(r, ax + (bx - ax) * t + (r() - .5) * .4, az + (bz - az) * t + (r() - .5) * .4, 1.9 + r() * .7, 1.8 + r() * .5, { cardSize: .55, tint: .85 + r() * .2 })); } };
  hedgeRun(x0 - 1.1, z0 - 1.1, x1 + 1.1, z0 - 1.1); hedgeRun(x1 + 1.1, z0 - 1.1, x1 + 1.1, z1 + 1.1); hedgeRun(x0 - 1.1, z0 - 1.1, x0 - 1.1, z1 + 1.1);
  for (const [x, z] of trees) if (!inside(x, z) && r() < .7) hedge.push(...bush(r, x + (r() - .5) * 2, z + (r() - .5) * 2, .9 + r() * .9, 1.6 + r() * 1.2, { cardSize: .6 }));
  /* the roof terrace's planter */
  hedge.push(...bush(r, 7.18, 4.02, .75, 1.0, { cardSize: .38, y0: 4.11, density: 1.3 }));
  const woodMesh = new THREE.Mesh(mergeGeometries(wood), barkMaterial()); woodMesh.castShadow = woodMesh.receiveShadow = true; woodMesh.userData.noAO = true;
  scene.add(woodMesh, cardMesh(crowns, leafMaterial(tex), r), cardMesh(dark, leafMaterial(texDark), r), cardMesh(hedge, leafMaterial(texHedge), r));
  return trees;
}

/* ---------- the garden's light: uplights under the nearer trees, the bollards' pools, the pool ---------- */
/* each tagged with its group, as the house's lamps are (live.js turns them on with the garden's lights) */
function lights(scene, trees) {
  const cd = (w) => w / (4 * PI), UPC = new THREE.Color().setRGB(1, .64, .34, THREE.LinearSRGBColorSpace);
  const tag = (o, group, base) => { o.userData.group = group; o.userData.base = base; if (o.isLight) o.userData.outdoor = true; return o; };
  const near = trees.map(([x, z, h]) => [x, z, h, Math.hypot(x + .9, z - .3)]).filter((t) => t[3] < 17).sort((a, b) => a[3] - b[3]).slice(0, 3);
  for (const [x, z, h] of near) {
    const l = new THREE.SpotLight(UPC, cd(60), h * 1.4, 35 * PI / 180, .8, 2); l.position.set(x + .5, .15, z + .4); l.target.position.set(x, h * .7, z);
    scene.add(tag(l, 'uplight', l.intensity), l.target);
  }
  /* the bollards' warm pools on the paving: light painted on, not computed (eight lamps for a few pixels each) */
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,200,140,.55)'); gr.addColorStop(.35, 'rgba(255,170,100,.18)'); gr.addColorStop(1, 'rgba(255,160,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const map = new THREE.CanvasTexture(c);
  BOLL.forEach(([x, z], i) => { const pool = tag(new THREE.MeshBasicMaterial({ map, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), 'post' + i, 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), pool); m.rotation.x = -PI / 2; m.position.set(x, .075, z); m.renderOrder = 1; m.userData.noAO = true; scene.add(m); });
  /* the pool, lit from under the water: its glow on the coping and the planting beside it */
  const pl = new THREE.PointLight(new THREE.Color().setRGB(.35, .75, .8, THREE.LinearSRGBColorSpace), .9, 6, 2);
  pl.position.set(-6.3, .35, 11.9); scene.add(tag(pl, 'poolLight', pl.intensity));
}
