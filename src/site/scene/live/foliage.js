/* Trees and bushes grown in code. A tree is a trunk that forks three times into tapered limbs, with clusters of
   leaf cards at the ends of its twigs; a bush is a mound of the same cards. The leaves are painted on a canvas
   (no photo), and every card is lit as if it were part of a rounded crown (its normal leans out from the crown's
   centre), which is what makes a canopy read as a volume and not as a scatter of flat cards. Everything here is
   instanced or merged: a hundred trees cost three draw calls. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* ---------- the leaf painting ---------- */
export function leafTexture(r, { leaves = 34, size = 512, hue = [88, 128], light = [16, 34], broad = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
  const S = size / 512;
  for (let i = 0; i < leaves; i++) {
    /* leaves along a few twigs radiating from the middle, larger toward the outside */
    const a = r() * Math.PI * 2, d = (40 + r() * 190) * S, px = size / 2 + Math.cos(a) * d, py = size / 2 + Math.sin(a) * d;
    const L = (52 + r() * 46) * S * (0.7 + d / (230 * S) * .5), W = L * (.34 + r() * .12) * broad, rot = a + (r() - .5) * 1.1;
    const h = hue[0] + r() * (hue[1] - hue[0]), s = 24 + r() * 22, l = light[0] + r() * (light[1] - light[0]);
    x.save(); x.translate(px, py); x.rotate(rot);
    const g = x.createLinearGradient(-L / 2, 0, L / 2, 0);
    g.addColorStop(0, `hsl(${h},${s}%,${l * .8}%)`); g.addColorStop(1, `hsl(${h - 6},${s + 6}%,${l * 1.25}%)`);
    x.fillStyle = g;
    x.beginPath(); x.moveTo(-L / 2, 0);
    x.bezierCurveTo(-L / 4, -W, L / 4, -W * .9, L / 2, 0);
    x.bezierCurveTo(L / 4, W * .9, -L / 4, W, -L / 2, 0); x.fill();
    x.strokeStyle = `hsla(${h - 10},${s}%,${l * 1.5}%,.55)`; x.lineWidth = 1.4 * S;
    x.beginPath(); x.moveTo(-L / 2, 0); x.lineTo(L / 2.2, 0); x.stroke();
    x.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/* A tree that stands between the camera and the house fades out of the picture (as the engine's do), by a screen
   door: its cards and limbs are let through pixel by pixel, so it needs no sorting. Its shadow stays. Every tree's
   visibility is one texel of a small texture (texel 0, always 1, is for hedges and bushes). */
const VIS = { treeVis: { value: null }, treeN: { value: 1 } };
const FADE_V = ['#include <common>', '#include <common>\nattribute float aTree; uniform sampler2D treeVis; uniform float treeN; varying float vVis;'];
const FADE_V2 = ['#include <begin_vertex>', '#include <begin_vertex>\nvVis = texture2D(treeVis, vec2((aTree + .5) / treeN, .5)).r;'];
const FADE_F = ['#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
  if (vVis < .995 && fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > vVis) discard;`];
function fades(sh) {
  Object.assign(sh.uniforms, VIS);
  sh.vertexShader = sh.vertexShader.replace(...FADE_V).replace(...FADE_V2);
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vVis;').replace(...FADE_F);
}
export function leafMaterial(map) {
  const m = new THREE.MeshStandardMaterial({ map, alphaTest: .5, side: THREE.DoubleSide, roughness: .78 });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aCenter;')
      .replace('#include <defaultnormal_vertex>', `#include <defaultnormal_vertex>
        vec3 crownN = normalize((instanceMatrix * vec4(position, 1.)).xyz - aCenter);
        transformedNormal = normalize(mix(transformedNormal, mat3(viewMatrix) * crownN, .8));`);
    /* both faces of a card share the crown's normal */
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>',
      THREE.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;', ''));
    fades(sh);
  };
  return m;
}
/* trees: [x, z, height, crown width], in the order of their ids (1, 2...). fade(camera) sets each tree's
   visibility by the engine's rule: a tree well before the point the camera looks at, near its line of sight and
   tall enough to hide the house, goes. Returns whether anything changed. */
export function treeFade(trees) {
  const n = trees.length + 1, data = new Uint8Array(n).fill(255), tex = new THREE.DataTexture(data, n, 1, THREE.RedFormat, THREE.UnsignedByteType);
  tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.needsUpdate = true;
  VIS.treeVis.value = tex; VIS.treeN.value = n;
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  return { tex, fade(eye, tgt) {
    const fx = tgt[0] - eye[0], fz = tgt[2] - eye[2], camR = Math.hypot(fx, fz) || 1, f0 = fx / camR, f1 = fz / camR;
    let changed = false;
    trees.forEach(([x, z, h, w], i) => {
      let f = 1;
      const vx = x - eye[0], vz = z - eye[2], al = vx * f0 + vz * f1;
      if (al > 0 && al < camR * .9) { const d = Math.hypot(vx, vz) || 1, lat = Math.abs(vx * f1 - vz * f0);
        f = 1 - ss(.9, .7, al / camR) * (1 - ss(.22, .36, (lat - w * .45) / d)) * ss(2.5, 5, h); }
      const v = Math.round(f * 255); if (data[i + 1] !== v) { data[i + 1] = v; changed = true; }
    });
    if (changed) tex.needsUpdate = true;
    return changed;
  } };
}

/* cards: { p: [x,y,z], c: [crown centre], s: size, tint } -> one instanced mesh */
export function cardMesh(cards, material, r) {
  const geo = new THREE.PlaneGeometry(1, 1);
  const im = new THREE.InstancedMesh(geo, material, cards.length);
  const centre = new Float32Array(cards.length * 3), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
  cards.forEach((k, i) => {
    e.set((r() - .5) * 2.4 - .6, r() * Math.PI * 2, (r() - .5) * 1.2); q.setFromEuler(e);
    m4.compose(new THREE.Vector3(...k.p), q, new THREE.Vector3(k.s, k.s, k.s)); im.setMatrixAt(i, m4);
    centre.set(k.c, i * 3);
    const t = k.tint == null ? 1 : k.tint; col.setRGB(t * (.92 + r() * .16), t * (.92 + r() * .16), t * (.9 + r() * .12)); im.setColorAt(i, col);
  });
  geo.setAttribute('aCenter', new THREE.InstancedBufferAttribute(centre, 3));
  geo.setAttribute('aTree', new THREE.InstancedBufferAttribute(Float32Array.from(cards, (k) => k.tree || 0), 1));
  im.castShadow = im.receiveShadow = true; im.userData.noAO = true;
  im.computeBoundingSphere();
  return im;
}

/* ---------- a tree ---------- */
const up = new THREE.Vector3(0, 1, 0);
function limb(a, b, r0, r1, seg) {
  const d = new THREE.Vector3().subVectors(b, a), len = d.length();
  const g = new THREE.CylinderGeometry(r1, r0, len, seg, 1, true);
  g.applyMatrix4(new THREE.Matrix4().compose(a.clone().addScaledVector(d, .5), new THREE.Quaternion().setFromUnitVectors(up, d.normalize()), new THREE.Vector3(1, 1, 1)));
  g.deleteAttribute('uv');
  return g;
}
/* height h (m); crown: how wide it spreads against its height; returns wood geometry and leaf cards */
export function grow(r, x, z, h, { crown = .55, cardSize = 1.1, density = 1, tint = 1 } = {}) {
  const wood = [], cards = [];
  const base = new THREE.Vector3(x, 0, z);
  const trunkTop = base.clone().add(new THREE.Vector3((r() - .5) * .5, h * (.36 + r() * .1), (r() - .5) * .5));
  const R0 = .035 * h * (.8 + r() * .4);
  wood.push(limb(base, trunkTop, R0, R0 * .7, 8));
  const centre = new THREE.Vector3(x, h * .68, z);
  const fork = (p, dir, len, rad, depth) => {
    const n = depth === 0 ? 3 + Math.floor(r() * 3) : 2 + Math.floor(r() * 2);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + r() * 1.2, out = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
      const d = dir.clone().multiplyScalar(1.2 - depth * .25).addScaledVector(out, crown * (1.1 + r() * .5)).add(new THREE.Vector3(0, .25, 0)).normalize();
      const L = len * (.75 + r() * .4), end = p.clone().addScaledVector(d, L);
      wood.push(limb(p, end, rad, rad * .62, depth < 1 ? 6 : 4));
      if (depth < 2) fork(end, d, len * .72, rad * .6, depth + 1);
      else {
        const k = Math.round((6 + r() * 5) * density);
        for (let j = 0; j < k; j++) {
          const o = new THREE.Vector3(r() - .5, (r() - .3) * .8, r() - .5).multiplyScalar(cardSize * 1.6);
          cards.push({ p: end.clone().add(o).toArray(), c: centre.toArray(), s: cardSize * (.75 + r() * .5), tint: tint * (.85 + r() * .3) });
        }
      }
    }
  };
  fork(trunkTop, new THREE.Vector3(0, 1, 0), h * .3, R0 * .7, 0);
  return { wood: mergeGeometries(wood), cards };
}

/* a bush: a mound of cards around a hidden core */
export function bush(r, x, z, h, w, { cardSize = .7, tint = 1, density = 1, y0 = 0 } = {}) {
  const cards = [], n = Math.round(w * h * 26 * density), c = [x, y0 + h * .45, z];
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, rr = Math.sqrt(r()), y = r();
    const p = [x + Math.cos(a) * rr * w * .5, y0 + h * (.15 + .85 * y) * (1 - rr * rr * .35), z + Math.sin(a) * rr * w * .5];
    cards.push({ p, c, s: cardSize * (.7 + r() * .6), tint: tint * (.8 + r() * .35) });
  }
  return cards;
}

export function barkMaterial() {
  const m = new THREE.MeshStandardMaterial({ color: '#4a4036', roughness: .95 });
  m.onBeforeCompile = fades;
  return m;
}
