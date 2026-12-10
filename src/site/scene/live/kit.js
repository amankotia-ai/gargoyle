/* The live house's toolkit: seeded randomness, the materials (CC0 textures, recoloured), and a geometry builder that
   collects every surface by material and merges each into one mesh, so the whole house costs a few dozen draw
   calls. UVs are projected in metres along each face's main axis, so grain runs on continuously from piece to
   piece and a texture's size is set once, on its material. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* the assets ship with the site, in public/house (served under the site's base path) */
export const ASSET = import.meta.env.BASE_URL + 'house/';
export const PI = Math.PI;

export function rng(seed) {
  return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* ---------- textures and materials ---------- */
const TEX = ['oak_floor', 'oak_light', 'oak_nor', 'walnut', 'paving', 'paving_nor', 'boucle', 'boucle_nor', 'linen_oat',
  'linen_sage', 'linen_rust', 'linen_nor', 'rug_oat', 'lawn', 'lawn_nor', 'mulch', 'painting'];
const IMG = {};
export async function loadTextures() {
  if (TEX.every((n) => IMG[n])) return;                // once a visit: a second story on the page reuses them
  /* decoded off the main thread (an image element would be decoded on it, the moment it is first drawn) */
  const bl = typeof createImageBitmap !== 'undefined' ? new THREE.ImageBitmapLoader().setOptions({ imageOrientation: 'flipY' }) : null;
  const tl = new THREE.TextureLoader();
  await Promise.all(TEX.map(async (n) => {
    const url = ASSET + 'tex/' + n + '.webp';
    IMG[n] = bl ? new THREE.Texture(await bl.loadAsync(url)) : await tl.loadAsync(url);
  }));
}
export function tex(name, size, srgb = true) {
  const t = IMG[name].clone();
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / size, 1 / size); t.anisotropy = 8; t.needsUpdate = true;
  return t;
}
export const lin = (r, g, b) => new THREE.Color().setRGB(r, g, b, THREE.LinearSRGBColorSpace);
export const WARM = lin(1, .7, .45);

/* Limewash: a plaster's slow mottling, painted in code as tileable noise (a few octaves of value noise on a
   wrapping lattice), laid over the plaster's colour at a couple of metres a tile. It is what makes a wall read as
   a trowelled surface and not as paint on a computer. */
function limewash(size = 256) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), img = x.createImageData(size, size), r = rng(23);
  const oct = [[4, .42], [8, .26], [16, .17], [32, .1], [64, .05]].map(([n, a]) => ({ n, a, v: Float32Array.from({ length: n * n }, r) }));
  const sm = (t) => t * t * (3 - 2 * t);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    let h = 0;
    for (const o of oct) { const u = i / size * o.n, v = j / size * o.n, i0 = Math.floor(u), j0 = Math.floor(v), fu = sm(u - i0), fv = sm(v - j0);
      const at = (a, b) => o.v[((b % o.n) * o.n) + (a % o.n)];
      h += o.a * ((at(i0, j0) * (1 - fu) + at(i0 + 1, j0) * fu) * (1 - fv) + (at(i0, j0 + 1) * (1 - fu) + at(i0 + 1, j0 + 1) * fu) * fv); }
    const k = (i + j * size) * 4, l = .86 + .16 * h;
    img.data[k] = 255 * Math.min(1, l * 1.005); img.data[k + 1] = 255 * l; img.data[k + 2] = 255 * Math.min(1, l * .985); img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}
/* Glass that reflects as glass does: its tint fades with its opacity, but what it mirrors (the sky by day, a lamp at
   night) is added at full strength, as on a real pane (premultiplied, so the reflection is not dimmed with the tint) */
function glassMaterial() {
  const g = new THREE.MeshPhysicalMaterial({ color: '#cfdcd8', roughness: .04, metalness: 0, transparent: true, opacity: .12, depthWrite: false, envMapIntensity: 1, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor });
  g.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>',
    'gl_FragColor = vec4(totalDiffuse * diffuseColor.a + totalSpecular + totalEmissiveRadiance, diffuseColor.a);'); };
  return g;
}

export const M = {};
export function makeMaterials() {
  const std = (o) => new THREE.MeshStandardMaterial(o), phys = (o) => new THREE.MeshPhysicalMaterial(o);
  const texd = (map, size, nor, ns, extra = {}) => ({ map: tex(map, size), ...(nor ? { normalMap: tex(nor, size, false), normalScale: new THREE.Vector2(ns, ns) } : {}), ...extra });
  const cloth = (map, size, nor, ns, sheen) => phys({ ...texd(map, size, nor, ns), roughness: .92, sheen, sheenRoughness: .8, sheenColor: new THREE.Color('#fff4e6') });
  Object.assign(M, {
    plaster: std({ map: (() => { const t = limewash(); t.repeat.set(1 / 2.4, 1 / 2.4); return t; })(), color: '#EDE5D7', roughness: .93 }),   // warm limewashed plaster
    oak_floor: std({ ...texd('oak_floor', 1.2, 'oak_nor', .35), color: '#C4A584', roughness: .42 }),   // a deeper, warmer oak
    oak: std({ ...texd('oak_light', 1.2, 'oak_nor', .3), roughness: .5 }),
    walnut: std({ ...texd('walnut', 1.2), roughness: .45 }),
    concrete: std({ color: '#BDBAB2', roughness: .85 }),
    paving: std({ ...texd('paving', 2, 'paving_nor', .6), roughness: .8 }),
    frame: std({ color: '#2A2B29', roughness: .38, metalness: .6 }),
    ink: std({ color: '#222322', roughness: .45, metalness: .4 }),
    brass: std({ color: '#B8935A', roughness: .3, metalness: 1 }),
    boucle: cloth('boucle', .34, 'boucle_nor', .8, .4),
    linen_oat: cloth('linen_oat', .27, 'linen_nor', .6, .3),
    linen_sage: cloth('linen_sage', .27, 'linen_nor', .6, .3),
    linen_rust: cloth('linen_rust', .27, 'linen_nor', .6, .3),
    rug: cloth('rug_oat', .55, null, 0, .3),
    leather: std({ color: '#A9683E', roughness: .45 }),
    stone: std({ color: '#E2DCD0', roughness: .35 }),
    quartz: std({ color: '#EFEDE8', roughness: .25 }),
    lacquer: std({ color: '#E7E3DA', roughness: .5 }),
    char: std({ color: '#3A3936', roughness: .6 }),
    glassk: std({ color: '#141516', roughness: .08 }),
    ceramic: std({ color: '#D8CDBA', roughness: .4 }),
    mulch: std({ ...texd('mulch', 1.3), roughness: .95 }),
    teak: std({ ...texd('walnut', 1.0), roughness: .6 }),
    cushion_out: phys({ color: '#E4DFD4', roughness: .9, sheen: .3, sheenRoughness: .8 }),
    shade: std({ color: '#F1EBDD', roughness: .9, emissive: lin(1, .82, .62), emissiveIntensity: 1.6 }),
    bulb: std({ color: '#fff2dc', roughness: .5, emissive: lin(1, .85, .62), emissiveIntensity: 12 }),
    strip: std({ color: '#fff2dc', roughness: .5, emissive: lin(1, .82, .58), emissiveIntensity: 14 }),
    cap: std({ color: '#D9CDBA', roughness: 1, emissive: new THREE.Color('#E3C9A4'), emissiveIntensity: .035 }),
    water: phys({ color: '#061518', roughness: .06, emissive: lin(.008, .035, .042), emissiveIntensity: 1 }),
    painting: std({ map: (() => { const t = IMG.painting.clone(); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; })(), roughness: .85 }),
    fruit: std({ color: '#D9A43A', roughness: .45 }),
    book_a: std({ color: '#B4643E', roughness: .7 }), book_b: std({ color: '#7D8A6E', roughness: .7 }),
    book_c: std({ color: '#E3DACB', roughness: .7 }), book_d: std({ color: '#2F3236', roughness: .7 }), book_e: std({ color: '#C49A52', roughness: .7 }),
    glass: glassMaterial(),
    /* added for the rooms upstairs and the details */
    duvet: phys({ color: '#EFEBE3', roughness: .95, sheen: .5, sheenRoughness: .7, sheenColor: new THREE.Color('#ffffff') }),
    sheet: phys({ color: '#F4F1EA', roughness: .9, sheen: .4, sheenRoughness: .6 }),
    wool_rust: cloth('linen_rust', .2, 'linen_nor', .9, .5),
    sheer: phys({ color: '#F2EDE3', roughness: .95, sheen: .6, sheenRoughness: .6, side: THREE.DoubleSide, transparent: true, opacity: .82, depthWrite: true }),
    alu: std({ color: '#5A5C5E', roughness: .32, metalness: .8 }),
    gravel: std({ ...texd('paving', .6, 'paving_nor', 1.2), color: '#C9C2B4', roughness: .95 }),
    terracotta: std({ color: '#B4704E', roughness: .8 }),
    paper: std({ color: '#F6F0E2', roughness: .9, emissive: lin(1, .74, .46), emissiveIntensity: 3.2 }),
    mirror: std({ color: '#ffffff', roughness: .02, metalness: 1 }),
    candle: std({ color: '#F2EADB', roughness: .6 }),
    branch: std({ color: '#5B4A3A', roughness: .9 }),
  });
  return M;
}
export const NO_SHADOW = new Set(['shade', 'bulb', 'strip', 'glass', 'cap', 'paper', 'sheer']);

/* the rooms, inside their walls: a point is in one (ground floor 'in', upper 'up') or out */
export const ROOMS = { in: [[-7.68, .15, -4.18], [7.68, 3.05, 4.18]], up: [[-9.28, 3.6, -3.28], [2.08, 6.3, 5.28]] };
export function whereAt(x, y, z) {
  for (const k of ['in', 'up']) { const [a, b] = ROOMS[k]; if (x > a[0] && x < b[0] && y > a[1] && y < b[1] && z > a[2] && z < b[2]) return k; }
  return 'out';
}
/* A material indoors is its own copy, so the sky's light can be weaker inside (a room sees less of the sky than a
   wall outside does: live.js sets how much) */
const INM = {};
export function matFor(name, where = 'out') {
  const m = M[name] || canvasMat(name);
  if (where === 'out' || name === 'glass') return m;
  const k = name + '|' + where;
  if (!INM[k]) { INM[k] = m.clone(); INM[k].userData.inside = true; INM[k].name = k; if (m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile) INM[k].onBeforeCompile = m.onBeforeCompile; }
  return INM[k];
}
/* a lamp's own copy of a lit material (a shade, a bulb), named kind@group, so it dims with its lamp */
export function lampMat(kind, group) {
  const k = kind + '@' + group;
  if (!M[k]) { M[k] = M[kind].clone(); M[k].userData.group = group; M[k].userData.base = M[kind].emissiveIntensity; }
  return k;
}

/* ---------- geometry ---------- */
const _n = new THREE.Vector3();
/* UVs in metres along each vertex's main normal axis; swap turns vertical faces' grain upright (boards) */
export function boxUV(g, swap = false) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    _n.fromBufferAttribute(n, i); const ax = Math.abs(_n.x), ay = Math.abs(_n.y), az = Math.abs(_n.z);
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    let u, v;
    if (ay >= ax && ay >= az) { u = x; v = z; }
    else if (ax >= az) { [u, v] = swap ? [y, z] : [z, y]; }
    else { [u, v] = swap ? [y, x] : [x, y]; }
    uv[i * 2] = u; uv[i * 2 + 1] = v;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

/* the collector: surfaces by material, merged at the end */
/* layers: the garden, the ground floor and the upper floor are each drawn in a pass of their own with their own
   lamps, so a lamp lights only its own rooms (no lamp upstairs shines down through the floor) and the garden's
   lights never shade the rooms (three filters lights by the camera's layers). The sun lights all three. */
export const L = { OUT: 0, IN: 5, UP: 6, LAMP_IN: 11, LAMP_UP: 12 };
export const LAYER = { out: L.OUT, in: L.IN, up: L.UP };
export class Builder {
  constructor(where = 'out') { this.parts = {}; this.where = where; }
  add(mat, g, where = this.where) { const k = mat + '|' + where; (this.parts[k] = this.parts[k] || []).push(g.index ? g.toNonIndexed() : g); }
  /* a piece: build in local coordinates, then place it (loc, yaw) */
  piece(build, { loc = [0, 0, 0], yaw = 0, swap = false, after } = {}) {
    const local = [];
    const api = {
      box(x0, y0, z0, x1, y1, z1, m, bev = 0, seg = 2) {
        const w = Math.abs(x1 - x0), h = Math.abs(y1 - y0), d = Math.abs(z1 - z0);
        const r = Math.min(bev, .45 * Math.min(w, h, d));
        const g = r > .0005 ? new RoundedBoxGeometry(w, h, d, seg, r) : new THREE.BoxGeometry(w, h, d);
        g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); local.push([m, g]);
      },
      cyl(x, y, z, r, h, m, n = 24, r2 = null) {
        const g = new THREE.CylinderGeometry(r2 == null ? r : r2, r, h, n); g.translate(x, y + h / 2, z); local.push([m, g]);
      },
      sphere(x, y, z, r, m, ws = 24, hs = 16, sy = 1) { const g = new THREE.SphereGeometry(r, ws, hs); g.scale(1, sy, 1); g.translate(x, y, z); local.push([m, g]); },
      custom(g, m) { local.push([m, g]); },
      /* a soft block: a gridded cube pushed onto a superellipsoid (p: higher is squarer); half sizes h* */
      cushion(cx, cy, cz, hx, hy, hz, m, p = 5, cuts = 9, cyaw = 0, tilt = 0) {
        let g = new THREE.BoxGeometry(2, 2, 2, cuts + 1, cuts + 1, cuts + 1);
        g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g);
        const pos = g.attributes.position, R = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tilt, cyaw, 0, 'YXZ')), v = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i); const s = Math.pow(Math.abs(v.x) ** p + Math.abs(v.y) ** p + Math.abs(v.z) ** p, 1 / p);
          v.divideScalar(s).multiply(new THREE.Vector3(hx, hy, hz)).applyMatrix4(R).add(new THREE.Vector3(cx, cy, cz)); pos.setXYZ(i, v.x, v.y, v.z);
        }
        g.computeVertexNormals(); local.push([m, g]);
      },
    };
    build(api);
    const T = new THREE.Matrix4().compose(new THREE.Vector3(...loc), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw), new THREE.Vector3(1, 1, 1));
    for (const [m, g] of local) { g.applyMatrix4(T); boxUV(g, swap); if (after) after(m, g); this.add(m, g); }
  }
  /* one mesh per material */
  meshes() {
    const out = [];
    for (const [key, list] of Object.entries(this.parts)) {
      const [m, where] = key.split('|');
      const g = mergeGeometries(list.map((x) => { for (const k of Object.keys(x.attributes)) if (!['position', 'normal', 'uv'].includes(k)) x.deleteAttribute(k); return x; }));
      const mesh = new THREE.Mesh(g, matFor(m, where)); mesh.name = key;
      mesh.layers.set(m === 'glass' ? L.UP : LAYER[where]);     // glass is drawn last, over every room
      mesh.castShadow = !NO_SHADOW.has(m.split('@')[0]); mesh.receiveShadow = m !== 'glass';
      if (m === 'glass') mesh.userData.noAO = true;
      out.push(mesh);
    }
    return out;
  }
}
const canvas = {};
function canvasMat(key) {   // a plain painted colour, keyed 'canvas:r,g,b'
  if (!canvas[key]) { const [r, g, b] = key.split(':')[1].split(',').map(Number); canvas[key] = new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace), roughness: .85 }); }
  return canvas[key];
}
