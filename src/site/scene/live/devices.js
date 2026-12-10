/* What moves, and what the story's devices show, mirrored from the engine as it runs (house-scene.js hands them over
   as it builds them: see cap in story()). The doors, the sliding glass, the windows and the curtains are the
   engine's own geometry, placed every frame by the matrices the story sets on them; the devices' hardware (cameras,
   switches, sensors, the AC, the path lights) is the engine's too; their lit parts glow as the engine lights them;
   and their signals (camera cones, the presence map, the air from the AC, a visitor) are drawn by the engine's own
   shaders, so the two pictures never disagree. */
import * as THREE from 'three';
import { M, L, LAYER, whereAt, boxUV, matFor } from './kit.js';

const srgb = (v) => (v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4));
const S = 10;                                        // the engine's vertex: position, normal, colour, material id

/* the engine's material ids, as surfaces */
const look = (m) => (m === 3 ? 'metal' : m === 8 || m === 1 ? 'oak' : m === 9 ? 'lamp' : m === 14 ? 'gloss' : 'plastic');
const DM = {};
function devMat(kind, where) {
  if (kind === 'oak') return matFor('oak', where);
  const k = kind + '|' + where;
  if (!DM[k]) {
    DM[k] = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: kind === 'metal' ? .34 : kind === 'gloss' ? .18 : .48, metalness: kind === 'metal' ? .55 : 0 });
    if (where !== 'out') DM[k].userData.inside = true;
  }
  return DM[k];
}
/* triangles of an engine array, by look (and by room, for a fixed part), as geometry */
function geos(a, whereOf) {
  const out = {}, n = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
  for (let i = 0; i < a.length; i += 3 * S) {
    const kind = look(Math.round(a[i + 9]));
    e1.set(a[i + S] - a[i], a[i + S + 1] - a[i + 1], a[i + S + 2] - a[i + 2]); e2.set(a[i + 2 * S] - a[i], a[i + 2 * S + 1] - a[i + 1], a[i + 2 * S + 2] - a[i + 2]);
    n.crossVectors(e1, e2).normalize();
    const cx = (a[i] + a[i + S] + a[i + 2 * S]) / 3 + n.x * .02, cy = (a[i + 1] + a[i + S + 1] + a[i + 2 * S + 1]) / 3 + n.y * .02, cz = (a[i + 2] + a[i + S + 2] + a[i + 2 * S + 2]) / 3 + n.z * .02;
    const where = whereOf(cx, cy, cz), k = kind + '|' + where, o = out[k] || (out[k] = { kind, where, p: [], n: [], c: [] });
    for (let v = 0; v < 3; v++) { const j = i + v * S; o.p.push(a[j], a[j + 1], a[j + 2]); o.n.push(a[j + 3], a[j + 4], a[j + 5]); o.c.push(srgb(a[j + 6]), srgb(a[j + 7]), srgb(a[j + 8])); }
  }
  return Object.values(out).map((o) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(o.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(o.c, 3));
    boxUV(g); return { g, kind: o.kind, where: o.where };
  });
}
/* the engine's curtains hang nearly flat: their cloth is shaded as soft pleats, a fold every 13 cm or so across it */
function pleated(sh) {
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPleat;')
    .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvPleat = (modelMatrix * vec4(transformed, 1.)).xyz;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPleat;')
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  { vec3 nw = inverseTransformDirection(normal, viewMatrix), tw = normalize(cross(vec3(0., 1., 0.), nw) + 1e-5);
    float ph = dot(vPleat, tw) * 48.;
    nw = normalize(nw + tw * sin(ph) * .55); normal = normalize((viewMatrix * vec4(nw, 0.)).xyz); }`);
}
/* where a moving part is: in a room only if it is well inside one (a leaf in a wall's thickness is outside) */
function whereIs(a, m) {
  const b = new THREE.Box3(), v = new THREE.Vector3(), mm = new THREE.Matrix4().fromArray(m);
  for (let i = 0; i < a.length; i += S) b.expandByPoint(v.set(a[i], a[i + 1], a[i + 2]).applyMatrix4(mm));
  b.getCenter(v); return { where: whereAt(v.x, v.y, v.z), size: b.getSize(new THREE.Vector3()).length() };
}

export function buildDevices(scene, cap) {
  /* the devices' hardware, fixed where the engine put it */
  for (const a of cap.stat) for (const { g, kind, where } of geos(a, whereAt)) {
    const m = new THREE.Mesh(g, devMat(kind, where)); m.layers.set(LAYER[where]); m.castShadow = m.receiveShadow = true; scene.add(m);
  }
  /* the moving parts: a group each, placed by the engine's matrix; a lit part has its own material, so it glows as
     the engine lights it */
  const dyns = [];
  for (const d of cap.dyn) {
    const m0 = d.uM.value, grp = new THREE.Group(); grp.matrixAutoUpdate = false; grp.matrix.fromArray(m0);
    const src = d.g || d.gg, { where, size } = whereIs(src, m0), x = d.x, rec = { d, grp, copy: Float32Array.from(m0), last: m0, big: size > .6, lit: [], back: null };
    if (d.g) for (const { g, kind } of geos(d.g, () => where)) {
      let mat;
      if (x.uTwo) {                                   // a curtain: linen, lit through from behind by the lamp
        mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .96, side: THREE.DoubleSide, emissive: new THREE.Color().setRGB(1, .72, .46, THREE.LinearSRGBColorSpace), emissiveIntensity: 0 });
        mat.onBeforeCompile = pleated;
        if (where !== 'out') mat.userData.inside = true;
        rec.back = mat;
      } else if (kind === 'lamp' && x.uEmit) {
        const c = (x.uEmitCol && x.uEmitCol.value) || [1, .831, .604];
        mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, emissive: new THREE.Color().setRGB(srgb(c[0]), srgb(c[1]), srgb(c[2]), THREE.LinearSRGBColorSpace), emissiveIntensity: 0 });
        rec.lit.push({ mat, gain: x.uEmitCol ? 2.2 : 3.6 });
      } else mat = devMat(kind, where);
      const mesh = new THREE.Mesh(g, mat); mesh.layers.set(LAYER[where]); mesh.castShadow = kind !== 'lamp'; mesh.receiveShadow = true; grp.add(mesh);
    }
    if (d.gg) { const pos = []; for (let i = 0; i < d.gg.length; i += S) pos.push(d.gg[i], d.gg[i + 1], d.gg[i + 2]);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, M.glass); mesh.layers.set(L.UP); mesh.renderOrder = 2; mesh.userData.noAO = true; grp.add(mesh); }
    scene.add(grp); dyns.push(rec);
  }
  /* the signals, by the engine's own shaders: their uniforms are the engine's (what the story sets), but for the
     camera, the time and the fade, which are this picture's. The engine adds them to its finished picture; here they
     are light, before the tone curve, where the same amount reads stronger: uLive takes them down to match */
  const GU = { uVP: { value: new Float32Array(16) }, uCam: { value: [0, 0, 0] }, uFog: { value: [19, 37, 0] }, uT: { value: 0 }, uDraw: { value: 0 }, uLive: { value: .45 } };
  const tail = /o=vec4\(c,max\(c\.r,max\(c\.g,c\.b\)\)\);\}\s*$/;
  for (const g of cap.glow) {
    const fs = (g.grid ? cap.shaders.FS_GRID : cap.shaders.FS_GLOW).replace('out vec4 o;', 'uniform float uLive;out vec4 o;').replace(tail, 'c*=uLive;o=vec4(c,max(c.r,max(c.g,c.b)));}');
    const mat = new THREE.RawShaderMaterial({ vertexShader: cap.shaders.VS, fragmentShader: fs, glslVersion: THREE.GLSL3, side: THREE.DoubleSide, transparent: true, depthWrite: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation,
      uniforms: Object.assign({}, g.u, { uVP: GU.uVP, uCam: GU.uCam, uFog: GU.uFog, uT: GU.uT, uDraw: GU.uDraw, uLive: GU.uLive, uCut: cap.U.uCut, uCutZ: cap.U.uCutZ }) });
    const mesh = new THREE.Mesh(g.geo, mat); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.layers.set(L.UP); mesh.renderOrder = 3;
    mesh.userData.noAO = true; mesh.userData.shared = true;      // the engine's geometry: the engine disposes of it
    scene.add(mesh);
  }
  const flowing = cap.glow.filter((g) => g.u.uFlow && g.u.uFlow.value > 0).map((g) => g.u);

  /* every frame: the matrices and the lights the story has set. changed: anything to draw again; moved: something
     big enough to throw a different shadow */
  const same = (a, b) => { for (let i = 0; i < 16; i++) if (a[i] !== b[i]) return false; return true; };
  function update(camera, t, fade) {
    let changed = false, moved = false;
    for (const r of dyns) {
      const m = r.d.uM.value;
      if (m !== r.last || !same(m, r.copy)) { r.last = m; r.copy.set(m); r.grp.matrix.fromArray(m); r.grp.matrixWorldNeedsUpdate = true; changed = true; if (r.big) moved = true; }
      for (const l of r.lit) { const e = r.d.x.uEmit.value * l.gain; if (e !== l.mat.emissiveIntensity) { l.mat.emissiveIntensity = e; changed = true; } }
      if (r.back) { const e = r.d.x.uBack.value * .16; if (e !== r.back.emissiveIntensity) { r.back.emissiveIntensity = e; changed = true; } }
    }
    GU.uVP.value.set(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements);
    GU.uCam.value = camera.position.toArray(); GU.uFog.value = [fade[0], fade[1], 0];
    if (flowing.some((u) => u.uEmit.value > .001)) { GU.uT.value = t; changed = true; }
    return { changed, moved };
  }
  return { update };
}
