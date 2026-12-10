/* The house live: the villa, both its storeys and its garden, modelled, furnished, planted and lit in three.js, for
   every chapter of the home page's story but the plan (which flattens into a drawing, and stays the engine's). The
   story's own engine (../house-scene.js) still runs the story: its camera, its time of day, its devices. This draws
   over it, on a canvas of its own laid on the engine's, through the very same camera, and with what the engine is
   doing at that moment: its doors and curtains where they are, its lamps as bright as they are, its devices' signals
   drawn by its own shaders (devices.js), the house cut open where the engine cuts it. One house, never a second one
   beside it.

   Nothing is baked. The sun (and after dusk the moon) and the lamps light it every frame, the sky lights it and is
   seen in its glass, shadows are real, ground-truth ambient occlusion (GTAO) darkens the corners and contacts, and the
   lamps bloom. A frame is drawn only when something in it changed, and a shadow only when what casts it moved.

     const S = await live(engineCanvas, { cam, quiet, signal, cap, sky, state });
       cam: the chapter's camera, to warm up with; quiet: resolves when the page is still; cap: what the engine hands
       over (house-scene.js, story()); sky, state: the page's colour and the time of day, as render takes them
     S.render(cam, sky, { k, sky2, sun, t });   // the story's camera ({ eye, tgt, fov, sx, sy, cut, env, clay, dof,
                                                // focus }), the page's colour top and bottom (sRGB, 0 to 1), the time
                                                // of day (0 noon to 1 night), the sun's direction, the clock
     S.show(a);            // how much of it is seen over the engine's picture, 0 to 1
     S.dispose();
*/
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Pass } from 'three/examples/jsm/postprocessing/Pass.js';
import { loadTextures, makeMaterials, L } from './kit.js';
import { buildHouse } from './house.js';
import { buildGarden } from './garden.js';
import { buildDevices } from './devices.js';

const EXPOSURE = Math.pow(2, .35);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mixA = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/* a value by the time of day, between stops [k, value] */
function byK(stops, k) {
  let i = 0; while (i < stops.length - 2 && k > stops[i + 1][0]) i++;
  const [ka, a] = stops[i], [kb, b] = stops[i + 1], t = clamp((k - ka) / (kb - ka), 0, 1);
  return Array.isArray(a) ? mixA(a, b, t) : a + (b - a) * t;
}

/* ---------- the light by the time of day (0 noon, .38 golden hour, .62 dusk, .86 and on night) ---------- */
/* the sun, then the moon: colour (linear) and strength */
const SUN = [[0, [1, .94, .84, 4.2]], [.38, [1, .74, .48, 3.5]], [.62, [1, .52, .36, .9]], [.86, [.6, .72, 1, .42]], [1, [.6, .72, 1, .34]]];
/* the sky the house sees (and sees in its glass): zenith, horizon, ground, as radiance */
const SKYK = [
  [0, [.1, .14, .24, .2, .22, .25, .08, .07, .06]],
  [.38, [.07, .08, .14, .22, .16, .12, .06, .05, .04]],
  [.62, [.03, .035, .065, .11, .07, .065, .02, .018, .015]],
  [.86, [.012, .018, .034, .034, .038, .05, .008, .01, .007]],
  [1, [.01, .015, .028, .028, .032, .042, .007, .008, .006]]];

/* ---------- the page's fade ----------
   Everything dissolves into the page by its distance from the house (as the engine's does), to the page's own colour
   at that height on the screen (the page runs from one colour at the top to another at the bottom). Every material
   of the scene gets these few lines in place of three's fog. */
const FADE = { fadeTop: { value: new THREE.Color() }, fadeBot: { value: new THREE.Color() }, fadeRes: { value: 1 }, fadeNF: { value: new THREE.Vector2(19, 37) } };
const FOG = {
  '#include <fog_pars_vertex>': '#ifdef USE_FOG\n varying vec3 vFogWorld;\n#endif',
  '#include <fog_vertex>': `#ifdef USE_FOG
  vec4 fogP = vec4(transformed, 1.);
  #ifdef USE_INSTANCING
    fogP = instanceMatrix * fogP;
  #endif
  vFogWorld = (modelMatrix * fogP).xyz;
#endif`,
  '#include <fog_pars_fragment>': '#ifdef USE_FOG\n uniform vec3 fadeTop, fadeBot; uniform float fadeRes; uniform vec2 fadeNF; varying vec3 vFogWorld;\n#endif',
  '#include <fog_fragment>': `#ifdef USE_FOG
  gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(fadeBot, fadeTop, clamp(gl_FragCoord.y / fadeRes, 0., 1.)), smoothstep(fadeNF.x, fadeNF.y, length(vFogWorld.xz)));
#endif`,
};
function fades(m) {
  if (m.userData.fades || m.isShaderMaterial) return; m.userData.fades = true;
  const prev = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = function (sh, r) {
    prev.call(this, sh, r);
    Object.assign(sh.uniforms, FADE);
    for (const [a, b] of Object.entries(FOG)) { sh.vertexShader = sh.vertexShader.replace(a, b); sh.fragmentShader = sh.fragmentShader.replace(a, b); }
  };
  m.customProgramCacheKey = () => key + '|fade';
}

/* The linear colour that comes out of AgX (at this exposure) as the page's own colour, so the fade meets the page
   around the canvas without a seam. srgb: 0 to 1. */
function pageLinear(srgb, out = new THREE.Color()) {
  const mul = (m, v) => [m[0] * v[0] + m[3] * v[1] + m[6] * v[2], m[1] * v[0] + m[4] * v[1] + m[7] * v[2], m[2] * v[0] + m[5] * v[1] + m[8] * v[2]];
  const S2R = [.6274, .0691, .0164, .3293, .9195, .0880, .0433, .0113, .8956], R2S = [1.6605, -.1246, -.0182, -.5876, 1.1329, -.1006, -.0728, -.0083, 1.1187];
  const IN = [.856627153315983, .137318972929847, .11189821299995, .0951212405381588, .761241990602591, .0767994186031903, .0482516061458583, .101439036467562, .811302368396859];
  const OUT = [1.1271005818144368, -.1413297634984383, -.14132976349843826, -.11060664309660323, 1.157823702216272, -.11060664309660294, -.016493938717834573, -.016493938717834257, 1.2519364065950405];
  const curve = (x) => { const x2 = x * x, x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + .4298 * x2 + .1191 * x - .00232; };
  const agx = (c) => { let v = mul(S2R, c).map((t) => t * EXPOSURE); v = mul(IN, v).map((t) => Math.min(1, Math.max(0, (Math.log2(Math.max(t, 1e-10)) + 12.47393) / 16.499999)));
    v = mul(OUT, v.map(curve)).map((t) => Math.pow(Math.max(0, t), 2.2)); return mul(R2S, v); };
  const t = new THREE.Color().setRGB(srgb[0], srgb[1], srgb[2], THREE.SRGBColorSpace), want = [t.r, t.g, t.b];
  let x = want.slice();
  for (let i = 0; i < 80; i++) { const y = agx(x); x = x.map((v, k) => Math.max(1e-6, v * Math.pow(want[k] / Math.max(y[k], 1e-6), .7))); }
  return out.setRGB(x[0], x[1], x[2], THREE.LinearSRGBColorSpace);
}

/* the sky dome the house is lit by and seen in its glass: zenith, horizon and ground, with the sun (or the moon) */
function skyDome() {
  const u = { zen: { value: new THREE.Vector3() }, hor: { value: new THREE.Vector3() }, gnd: { value: new THREE.Vector3() }, sun: { value: new THREE.Vector3(0, 1, 0) }, sunC: { value: new THREE.Vector3() } };
  const scene = new THREE.Scene();
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: u, depthWrite: false,
    vertexShader: 'varying vec3 d; void main() { d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform vec3 zen, hor, gnd, sun, sunC; varying vec3 d;
      void main() {
        float h = d.y, s = max(dot(d, sun), 0.);
        vec3 c = h > 0. ? mix(hor, zen, pow(h, .55)) : mix(hor, gnd, pow(-h, .35));
        c += sunC * (pow(s, 1400.) * 60. + pow(s, 24.) * .35 + pow(s, 4.) * .06) * step(-.05, h);
        gl_FragColor = vec4(c, 1.);
      }` })));
  return { scene, u };
}

/* a breath between the heavy steps of the build, so the page keeps scrolling while it is made */
const breathe = () => new Promise((r) => setTimeout(r, 0));
const idle = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(() => r(), { timeout: 1500 }) : setTimeout(r, 200)));

/* the engine's lamp slots, and each slot's full strength (house-scene.js, devices: lamp()) */
const SLOT_BASE = [1.5, 1.15, 1.2, 1.4, .78, .95, 1, .85];

export async function live(before, { cam, signal, quiet, cap = null, sky = [22 / 255, 23 / 255, 21 / 255], state = { k: .9 } } = {}) {
  const gone = () => !!(signal && signal.aborted);
  const canvas = document.createElement('canvas');
  canvas.className = 'hm-stage__live'; canvas.style.opacity = '0'; canvas.style.visibility = 'hidden';
  before.after(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = EXPOSURE;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;              // a shadow is drawn again only when what casts it moves
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .5, 600);
  scene.fog = new THREE.Fog(0x000000, 19, 37);        // switches the fade on (its colour and reach are FADE's)
  let dead = false, composer = null, pm = null, envRT = null, restT = 0;
  const kept = [];                                    // made outside the scene, disposed with it
  function dispose() {
    if (dead) return; dead = true;
    scene.traverse((o) => {
      if (o.geometry && !o.userData.shared) o.geometry.dispose();
      for (const m of o.material ? [].concat(o.material) : []) { if (!o.userData.shared) for (const k in m) if (m[k] && m[k].isTexture) m[k].dispose(); m.dispose(); }
      if (o.isLight && o.shadow && o.shadow.map) o.shadow.dispose();
    });
    if (envRT) envRT.dispose(); if (pm) pm.dispose(); clearTimeout(restT); for (const x of kept) x.dispose();
    try { composer && composer.dispose(); } catch (e) { /* passes already gone */ }
    try { renderer.dispose(); renderer.forceContextLoss(); } catch (e) { /* context already lost */ }
    canvas.remove();
  }

  await loadTextures(); if (gone()) { dispose(); return null; }
  makeMaterials();
  await buildHouse(scene, { baked: !cap }); if (gone()) { dispose(); return null; }
  await breathe();
  const garden = await buildGarden(scene, { engine: !!cap }); if (gone()) { dispose(); return null; }
  await breathe();
  const devices = cap ? buildDevices(scene, cap) : null;

  /* the sun, and after dusk the moon: the one light that reaches every room */
  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0003; sun.shadow.normalBias = .03; sun.shadow.radius = 2;
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 20, far: 110 });
  sun.layers.set(L.OUT); sun.layers.enable(L.LAMP_IN); sun.layers.enable(L.LAMP_UP);
  scene.add(sun, sun.target);

  /* the page behind it all, top to bottom; the stars over it at night */
  const page = { top: new THREE.Color(), bot: new THREE.Color(), key: '' };
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false,
    uniforms: { top: FADE.fadeTop, bot: FADE.fadeBot, res: FADE.fadeRes },
    vertexShader: 'void main() { gl_Position = vec4(position.xy, .999, 1.); }',
    fragmentShader: 'uniform vec3 top, bot; uniform float res; void main() { gl_FragColor = vec4(mix(bot, top, clamp(gl_FragCoord.y / res, 0., 1.)), 1.); }' }));
  bg.frustumCulled = false; bg.renderOrder = -10; bg.userData.noAO = true; scene.add(bg);
  const stars = (() => {
    let seed = 77; const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const p = [], c = [];
    for (let i = 0; i < 1500; i++) { const a = r() * 2 * Math.PI, y = r(), q = Math.sqrt(1 - y * y), b = Math.pow(r(), 3.2); p.push(q * Math.cos(a), y, q * Math.sin(a)); c.push(.22 + .78 * b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(c, 1));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uStar: { value: 0 }, uPx: { value: 1 } },
      vertexShader: 'attribute float aB; uniform float uPx; varying float vA; void main() { gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position * 500., 1.); vA = aB * smoothstep(.03, .24, position.y); gl_PointSize = uPx * (1.4 + aB * 2.); }',
      fragmentShader: 'uniform float uStar; varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * vA * uStar; gl_FragColor = vec4(vec3(.9, .94, 1.) * a * .8, 1.); }' }));
    m.frustumCulled = false; m.renderOrder = -9; m.visible = false; return m;
  })();
  scene.add(stars);
  const poche = scene.children.find((o) => o.userData.poche);

  /* ---------- what the story sets: the lamps by group ---------- */
  const groups = {};
  const addTo = (g, o) => (groups[g] = groups[g] || []).push(o);
  const mats = new Set();
  scene.traverse((o) => {
    if (o.isLight && o.userData.group) addTo(o.userData.group, o);
    for (const m of o.material ? [].concat(o.material) : []) mats.add(m);
  });
  for (const m of mats) {
    if (m.userData.group) addTo(m.userData.group, m);
    if (m.userData.inside && 'envMapIntensity' in m) m.envMapIntensity = .55;    // a room sees less of the sky
    fades(m);
  }
  if (garden.trees) garden.trees.tex.needsUpdate = true;
  /* Every light is reckoned for every pixel of its pass, lit or not. So the lights come in sets (the garden's, each
     floor's lamps, each floor's daylight), and a set none of whose lights is lit leaves the picture altogether: by
     day the lamps, after dark the daylight. Each pass's programs for every combination of its sets are compiled
     while warming up, so a set coming or going costs nothing. */
  const SETS = {};
  scene.traverse((o) => {
    if (!o.isLight || !o.userData.group) return;
    const k = o.userData.outdoor ? 'out' : (o.layers.mask & (1 << L.LAMP_UP) ? 'up' : 'in') + (o.userData.group.startsWith('day') ? 'Day' : 'Lamp');
    (SETS[k] = SETS[k] || []).push(o);
  });
  const setOn = {};
  function lightSets(force) {
    let ch = false;
    for (const k in SETS) {
      const on = force ? force[k] : SETS[k].some((l) => level[l.userData.group] > .001);
      if (on === setOn[k]) continue; setOn[k] = on; ch = true;
      for (const l of SETS[k]) l.visible = on;
    }
    return ch;
  }
  const level = {};
  function setGroup(g, v) {
    if (level[g] === v) return false; level[g] = v;
    for (const o of groups[g] || []) {
      if (o.isLight) o.intensity = o.userData.base * v;
      else if (o.isMeshBasicMaterial) o.color.setScalar(o.userData.base * v);
      else o.emissiveIntensity = o.userData.base * v;
    }
    return true;
  }
  /* each group's level, from the engine's lamp slots and devices (or, with no engine, a lit evening) */
  function levels(k) {
    const day = 1 - ss(.4, .78, k), dusk = ss(.38, .8, k), indoor = 1 - ss(.55, .92, k);   // daylight lingers in the rooms
    const U = cap && cap.U, lv = (i) => (U ? clamp(U.uLC.value[3 * i] / SLOT_BASE[i], 0, 2) : 1), lvU = (u) => (u ? u.value : 1);
    const living = Math.max(lv(0), lv(4)), dining = lv(1), hall = lv(2), bed = lv(3), kitchen = lv(5), landing = lv(6), lantern = lv(7);
    const dl = cap ? cap.live : {}, yard = lvU(dl.soffit && dl.soffit.u);
    const out = { living, dining, hall, bed, kitchen, landing, lantern, porch: lvU(dl.porch), soffit: yard, uplight: yard * dusk, poolLight: yard * dusk,
      bounceIn: Math.max(living, dining, hall, kitchen) * (.5 + .5 * dusk), bounceUp: Math.max(bed, landing, lantern) * (.5 + .5 * dusk),
      dayIn: indoor * 1.7, dayUp: indoor * 1.7,
      spillLiving: living * dusk, spillDining: Math.max(dining, kitchen) * dusk, spillHall: hall * dusk, spillBed: Math.max(bed, lantern) * dusk };
    (dl.posts || []).forEach((p, i) => { out['post' + i] = p.u.value; });
    if (!cap) for (let i = 0; i < 8; i++) out['post' + i] = 1;
    return out;
  }

  /* ---------- the cutaway: the engine's, as clipping planes. Inside the house's footprint, above the cut, is cut
     away; the cut does not drop level but wipes along the house (house-scene.js, CUT_FN), which within the footprint
     is the higher of two planes: the rest height, and a sloped one moving down. ---------- */
  const planes = [new THREE.Plane(new THREE.Vector3(-1, 0, 0), -9.75), new THREE.Plane(new THREE.Vector3(1, 0, 0), -8.1),
    new THREE.Plane(new THREE.Vector3(0, 0, -1), -4.6), new THREE.Plane(new THREE.Vector3(0, 0, 1), -5.7),
    new THREE.Plane(new THREE.Vector3(0, -1, 0), 1000), new THREE.Plane(new THREE.Vector3(0, -1, 0), 1000)];
  for (const m of mats) if (!m.isShaderMaterial) { m.clippingPlanes = planes; m.clipIntersection = true; }
  let cutKey = '';
  function cut() {
    const U = cap ? cap.U : null, c = U ? U.uCut.value : [0, -9.75, 8.1, 0], z = U ? U.uCutZ.value : [-4.6, 5.7, 3.02, .8];
    const key = c.join() + z.join(); if (key === cutKey) return false; cutKey = key;
    const on = c[3] > .5 && c[0] > 0, [k, x0, x1] = c, [z0, z1, rest, w] = z;
    planes[0].set(new THREE.Vector3(-1, 0, 0), x0); planes[1].set(new THREE.Vector3(1, 0, 0), -x1);
    planes[2].set(new THREE.Vector3(0, 0, -1), z0); planes[3].set(new THREE.Vector3(0, 0, 1), -z1);
    if (!on) { planes[4].set(new THREE.Vector3(0, -1, 0), 1000); planes[5].set(new THREE.Vector3(0, -1, 0), 1000); }
    else {
      planes[4].set(new THREE.Vector3(0, -1, 0), rest);
      /* y > 7.25 + (rest - 7.25) * (k (1 + w) - w (x - x0) / (x1 - x0)) */
      const d = rest - 7.25, B = -d * w / (x1 - x0), A = 7.25 + d * (k * (1 + w) + w * x0 / (x1 - x0));
      planes[5].normal.set(B, -1, 0); planes[5].constant = A; planes[5].normalize();
    }
    if (poche) poche.visible = on;
    return true;
  }

  /* ---------- the passes: the garden and the house's outside, the ground floor's rooms with their lamps, the upper
     floor's with theirs (and the glass, and the devices' signals, over all) into one picture, over one depth ---------- */
  const OUTSIDE = 1 << L.OUT, GROUND = (1 << L.IN) | (1 << L.LAMP_IN), UPPER = (1 << L.UP) | (1 << L.LAMP_UP), ALL = (1 << L.OUT) | (1 << L.IN) | (1 << L.UP);
  const PASSES = [OUTSIDE, GROUND, UPPER];
  class Rooms extends Pass {
    constructor() { super(); this.needsSwap = false; }
    render(r, w, read) {
      const auto = r.autoClear; r.autoClear = false; r.setRenderTarget(read); r.clear();
      for (const mask of PASSES) { camera.layers.mask = mask; r.render(scene, camera); }
      camera.layers.mask = ALL;                         // the AO sees all of it
      r.autoClear = auto;
    }
  }
  /* the shadows, apart from the picture: a camera that sees every layer and every lamp, looking at nothing, so a
     render draws only the shadow maps that are due */
  const shadowCam = new THREE.PerspectiveCamera(1, 1, 1, 2); shadowCam.position.set(0, -1e4, 0); shadowCam.lookAt(0, -2e4, 0); shadowCam.updateMatrixWorld();
  shadowCam.layers.mask = ALL | (1 << L.LAMP_IN) | (1 << L.LAMP_UP);
  const shadowRT = new THREE.WebGLRenderTarget(1, 1);
  const lamps = []; scene.traverse((o) => { if (o.isLight && o.castShadow) { o.shadow.autoUpdate = false; o.shadow.needsUpdate = true; lamps.push(o); } });
  /* The page and the stars are drawn wherever a camera looks, this one too: they are kept out of it (they cast
     nothing), or the stars' program was compiled for this camera's lamps the first night, mid-scroll. */
  function shadows() {
    const prev = renderer.getRenderTarget(), sv = stars.visible; renderer.shadowMap.needsUpdate = true;
    bg.visible = stars.visible = false;
    renderer.setRenderTarget(shadowRT); renderer.render(scene, shadowCam); renderer.setRenderTarget(prev);
    bg.visible = true; stars.visible = sv;
  }
  /* A lamp whose set is out of the picture (lightSets) is not drawn, so three leaves its shadow due; it is drawn when
     the set comes back. Counting it would draw every frame at rest, and run the shadow pass for nothing each time. */
  const seen = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const due = () => lamps.some((l) => l.shadow.needsUpdate && seen(l));

  composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
  const rooms = new Rooms(); composer.addPass(rooms);
  const gtao = new GTAOPass(scene, camera, 1, 1);
  const gtaoSize = gtao.setSize.bind(gtao); gtao.setSize = (w, h) => gtaoSize(Math.round(w / 2), Math.round(h / 2));   // AO is soft: half size
  gtao.updateGtaoMaterial({ radius: .55, distanceExponent: 1.6, thickness: 1.2, scale: 1.2, samples: 12, distanceFallOff: 1 });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
  gtao.blendIntensity = .9;
  gtao.normalMaterial.clippingPlanes = planes; gtao.normalMaterial.clipIntersection = true;
  /* foliage is cut from its cards by alpha, glass is seen through, the signals are light: none is in the AO's depth */
  const ov = gtao.overrideVisibility.bind(gtao);
  gtao.overrideVisibility = function () { ov(); this.scene.traverse((o) => { if (o.userData.noAO) o.visible = false; }); };
  composer.addPass(gtao);
  /* depth of field, as the engine's close-ups have it: from the AO's depth, a disc of samples as wide as the point is
     out of focus */
  const dof = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, near: { value: .5 }, far: { value: 600 }, focus: { value: 10 }, amt: { value: 0 }, maxR: { value: 10 }, res: { value: new THREE.Vector2(1, 1) } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform sampler2D tDiffuse, tDepth; uniform float near, far, focus, amt, maxR; uniform vec2 res; varying vec2 vUv;
      float coc(vec2 uv) { float z = 2. * near * far / (far + near - (texture2D(tDepth, uv).x * 2. - 1.) * (far - near));
        return clamp(abs(z - focus) / max(z, .001) * 2.4, 0., 1.) * amt * maxR; }
      void main() {
        vec4 c0 = texture2D(tDiffuse, vUv); float r = coc(vUv);
        if (r < .6) { gl_FragColor = c0; return; }
        vec3 acc = c0.rgb; float wt = 1.;
        for (int i = 0; i < 20; i++) {
          float t = sqrt((float(i) + .5) / 20.), a = float(i) * 2.39996;
          vec2 uv = vUv + vec2(cos(a), sin(a)) * t * r / res;
          float w = clamp(coc(uv) - t * r + 1., 0., 1.);
          acc += texture2D(tDiffuse, uv).rgb * w; wt += w;
        }
        gl_FragColor = vec4(acc / wt, c0.a);
      }` });
  dof.enabled = false; composer.addPass(dof);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), .32, .55, 1.1);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  /* the grade: a little warmth and colour in the mid and high tones, as a film stock would; the engine's clay (its
     drawings' muted look) as it fades in; and the page's own colour left exactly as it is, so the fade still meets it */
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, pTop: { value: new THREE.Vector3() }, pBot: { value: new THREE.Vector3() }, clay: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform vec3 pTop, pBot; uniform float clay; varying vec2 vUv;
      void main() {
        vec4 c = texture2D(tDiffuse, vUv);
        float l = dot(c.rgb, vec3(.2126, .7152, .0722)), k = smoothstep(.1, .45, l);
        vec3 g = mix(c.rgb, mix(vec3(l), c.rgb, 1.14) * vec3(1.035, 1.0, .94), k);
        g = mix(g, vec3(l) * vec3(1.02, 1., .97), clay);
        float pg = 1. - smoothstep(.008, .035, length(c.rgb - mix(pBot, pTop, vUv.y)));
        gl_FragColor = vec4(mix(g, c.rgb, pg), c.a);
      }` });
  composer.addPass(grade);

  /* ---------- size, camera, page ----------
     At most one and a half pixels to the CSS pixel and about three million in all, times q: what this machine can
     draw in the time a frame has (as the engine does, measured only at rest: tune) */
  let W = 0, H = 0, D = 0, q = 1, base = 1;
  function size() {
    const cw = canvas.clientWidth || before.clientWidth || innerWidth, ch = canvas.clientHeight || before.clientHeight || innerHeight;
    base = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(3.2e6 / Math.max(1, cw * ch)));
    const dpr = Math.max(.5, base * q);
    if (cw === W && ch === H && dpr === D) return false;
    W = cw; H = ch; D = dpr;
    renderer.setPixelRatio(dpr); renderer.setSize(cw, ch, false); composer.setPixelRatio(dpr); composer.setSize(cw, ch);
    FADE.fadeRes.value = Math.round(ch * dpr); stars.material.uniforms.uPx.value = dpr;
    dof.uniforms.res.value.set(cw * dpr, ch * dpr); dof.uniforms.maxR.value = ch * dpr * .011; dof.uniforms.tDepth.value = gtao.depthTexture;
    return true;
  }
  /* the story's camera, as the engine sets it: looking from eye to tgt, the picture then shifted by (sx, sy) so the
     house keeps its side of the page and the words the other */
  const shift = new THREE.Matrix4();
  function aim(c) {
    camera.position.set(c.eye[0], c.eye[1], c.eye[2]); camera.up.set(0, 1, 0); camera.lookAt(c.tgt[0], c.tgt[1], c.tgt[2]);
    camera.fov = c.fov * 180 / Math.PI; camera.aspect = W / Math.max(1, H);
    camera.near = Math.max(.1, c.near || .4); camera.far = Math.max(600, c.far || 0); camera.updateProjectionMatrix();
    shift.makeTranslation(c.sx || 0, c.sy || 0, 0);
    camera.projectionMatrix.premultiply(shift); camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
    dof.uniforms.near.value = camera.near; dof.uniforms.far.value = camera.far;
  }
  function setPage(top, bot) {
    const key = top.map((v) => v.toFixed(3)).join() + (bot ? bot.map((v) => v.toFixed(3)).join() : '');
    if (key === page.key) return false; page.key = key;
    pageLinear(top, FADE.fadeTop.value); pageLinear(bot || top, FADE.fadeBot.value);
    grade.uniforms.pTop.value.fromArray(top); grade.uniforms.pBot.value.fromArray(bot || top);
    if (poche) poche.material.color.copy(pageLinear([.17, .17, .165]));
    return true;
  }

  /* ---------- the time of day ---------- */
  const dome = skyDome(); pm = new THREE.PMREMGenerator(renderer);
  const blitScene = new THREE.Scene(), blitCam = new THREE.Camera();
  const blit = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { map: { value: null } }, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' }));
  blit.frustumCulled = false; blitScene.add(blit);
  /* Three's PMREM draws the sky over a backdrop material it makes and throws away on every call, and the program
     went with it, so every change of light compiled that program again: a stall of 50 to 150 ms, several times a
     flight. One backdrop kept here, drawn once, holds the program. The light comes out exactly as before. */
  const backdrop = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial({ name: 'PMREM.Background', side: THREE.BackSide, depthWrite: false, depthTest: false }));
  const backdropRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace, depthBuffer: false });
  { const prev = renderer.getRenderTarget(), tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping;
    renderer.setRenderTarget(backdropRT); renderer.render(backdrop, new THREE.PerspectiveCamera(90, 1, .1, 100));
    renderer.setRenderTarget(prev); renderer.toneMapping = tm; }
  kept.push(backdrop.geometry, backdrop.material, backdropRT);
  let skyK = -1, sunAt = new THREE.Vector3();
  function setSky(k, dir) {
    let changed = false;
    const d = new THREE.Vector3().fromArray(dir || [-.5, .6, .6]).normalize();
    const s = byK(SUN, k);
    sun.color.setRGB(s[0], s[1], s[2], THREE.LinearSRGBColorSpace); sun.intensity = s[3];
    sun.position.copy(d).multiplyScalar(60); sun.target.position.set(-.9, 0, .3); sun.position.add(sun.target.position);
    sun.updateMatrixWorld(); sun.target.updateMatrixWorld();
    if (d.angleTo(sunAt) > .3 * Math.PI / 180) { sunAt.copy(d); sun.shadow.needsUpdate = true; changed = true; }
    if (Math.abs(k - skyK) > .015) {
      skyK = k; changed = true;
      const c = byK(SKYK, k), u = dome.u;
      u.zen.value.fromArray(c, 0); u.hor.value.fromArray(c, 3); u.gnd.value.fromArray(c, 6);
      u.sun.value.copy(d); u.sunC.value.set(s[0], s[1], s[2]).multiplyScalar(s[3] * (k > .74 ? .25 : 1));
      /* into the same texture every time: a new one would send every material back through its program */
      const rt = pm.fromScene(dome.scene, 0, .1, 100);
      if (!envRT) { envRT = rt; scene.environment = rt.texture; }
      else { blit.material.uniforms.map.value = rt.texture; const prev = renderer.getRenderTarget();
        renderer.setRenderTarget(envRT); renderer.render(blitScene, blitCam); renderer.setRenderTarget(prev); rt.dispose(); }
    }
    bloom.strength = .12 + .2 * ss(.44, .66, k);
    return changed;
  }

  /* ---------- what a frame costs, at rest ----------
     A frame is timed while nothing moves (the wait is a stall, never a dropped frame while scrolling) and read as a
     fixed part plus a part that grows with the pixels, which says what pixel count makes a frame in about 13 ms. */
  const tiny = new THREE.WebGLRenderTarget(1, 1), px = new Uint8Array(4), gl = renderer.getContext();
  /* a clear queued behind the frame, then read back: the read waits for the whole frame to be done */
  const sync = () => { const prev = renderer.getRenderTarget(); renderer.setRenderTarget(tiny); renderer.clear(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); renderer.setRenderTarget(prev); };
  let moves = 0, tunedAt = 0, lastArgs = null;
  function cost(n = 2) { sync(); const t0 = performance.now(); for (let i = 0; i < n; i++) composer.render(); sync(); return (performance.now() - t0) / n; }
  /* q never below about one pixel to the CSS pixel (softer than that reads as blur); a machine that cannot draw the
     house there in a fifth of a second's worth of frames (over 45 ms each, twice) is too slow for it, and the page
     goes back to the engine's picture (api.slow) */
  let slowN = 0;
  function tune() {
    if (dead || !lastArgs || shown < .5) return;
    const a = 4, c = cost(), b = Math.max(.5, c - a) / (q * q), floor = clamp(1 / Math.max(1, base), .55, 1);
    let want = clamp(Math.sqrt(Math.max(.05, 13 - a) / b), floor, 1); if (want > .96) want = 1;
    tunedAt = performance.now(); moves = 0;
    if (q <= floor + .01 && c > 45) { if (++slowN >= 2) api.slow = true; } else slowN = 0;
    if (want < q ? q - want < .05 : want - q < .12) return;
    q = clamp(want, q * .75, q * 1.3); drawn = ''; render(...lastArgs);
  }
  function rest() { clearTimeout(restT); restT = setTimeout(() => { if (!tunedAt || (moves > 20 && performance.now() - tunedAt > 3000)) tune(); }, 700); }

  /* ---------- a frame ---------- */
  let drawn = '';
  function render(c, sky, st = {}) {
    if (dead) return false;
    lastArgs = [c, sky, st];
    const resized = size();
    let changed = resized;
    const k = st.k != null ? st.k : .9;
    if (setPage(sky || [22 / 255, 23 / 255, 21 / 255], st.sky2)) changed = true;
    if (setSky(k, st.sun)) changed = true;
    const lv = levels(k);
    for (const g in lv) if (setGroup(g, lv[g])) changed = true;
    if (lightSets()) changed = true;
    if (cut()) changed = true;
    aim(c);
    /* the land around the house: all of it, or (env 0, the engine's studio) only the ground near the house */
    const env = c.env != null ? c.env : 1, fade = [9.5 + (19 - 9.5) * env, 15 + (37 - 15) * env];
    FADE.fadeNF.value.set(fade[0], fade[1]);
    const starA = ss(.62, .9, k) * env; stars.material.uniforms.uStar.value = starA; stars.visible = starA > .004;
    grade.uniforms.clay.value = c.clay || 0;
    dof.uniforms.focus.value = c.focus || 10; dof.uniforms.amt.value = Math.min(1, c.dof || 0); dof.enabled = (c.dof || 0) > .002;
    if (devices) { const d = devices.update(camera, st.t || 0, fade); if (d.changed) changed = true; if (d.moved) for (const l of lamps) l.shadow.needsUpdate = true; }
    if (garden.trees && garden.trees.fade(c.eye, c.tgt)) changed = true;
    const key = `${c.eye.join()}|${c.tgt.join()}|${c.fov}|${c.sx}|${c.sy}|${env}|${c.clay}|${c.dof}|${c.focus}`;
    if (!changed && key === drawn && !due()) return false;
    drawn = key;
    if (due()) shadows();
    composer.render();
    moves++; rest();
    return true;
  }
  let shown = -1;
  function show(a) {
    a = Math.round(Math.min(1, Math.max(0, a)) * 1000) / 1000;
    if (a === shown || dead) return; shown = a;
    canvas.style.opacity = String(a); canvas.style.visibility = a > 0 ? '' : 'hidden';
  }

  /* Warm up out of sight, a piece at a time, so the page keeps scrolling: every program each pass and the post need
     is compiled in the background (each pass with its own lamps, into the picture's own target), the textures go up
     one at a time, and the shadows and one unseen frame are drawn when the page is still (quiet, from the story; any
     idle moment otherwise). Then the first frame the reader sees costs no more than any other. */
  size();
  if (cam) aim(cam);
  setPage(sky, state.sky2); setSky(state.k != null ? state.k : .9, state.sun); cut();
  { const k0 = state.k != null ? state.k : .9, lv = levels(k0); for (const g in lv) setGroup(g, lv[g]); lightSets(); }
  renderer.setRenderTarget(composer.readBuffer);
  const was = Object.assign({}, setOn), combos = [[OUTSIDE, { out: true }], [OUTSIDE, { out: false }]];
  for (const a of [true, false]) for (const b of [true, false]) combos.push([GROUND, { inLamp: a, inDay: b }], [UPPER, { upLamp: a, upDay: b }]);
  /* three's compile takes the cut-away's planes from whatever was drawn last, not from the material: so the clipped
     materials are compiled just after drawing something clipped as they are, the rest just after something not
     clipped, or each would be compiled again the first time it is seen */
  const clipped = (m) => !!(m.clippingPlanes && m.clippingPlanes.length);
  const dummy = new THREE.Mesh(new THREE.PlaneGeometry(.01, .01), new THREE.MeshBasicMaterial({ clippingPlanes: planes, clipIntersection: true }));
  const plain = new THREE.MeshBasicMaterial(), dummyScene = new THREE.Scene().add(dummy);
  dummy.frustumCulled = false; dummy.layers.enableAll();
  const clipAs = (yes) => { dummy.material = yes ? dummy.userData.clip || (dummy.userData.clip = dummy.material) : plain;
    renderer.setRenderTarget(tiny); renderer.render(dummyScene, camera); renderer.setRenderTarget(composer.readBuffer); };
  const compiles = [];
  for (const [mask, f] of combos) {
    camera.layers.mask = mask; lightSets(Object.assign({}, setOn, f));
    for (const yes of [true, false]) {
      const away = [];
      scene.traverse((o) => { const m = o.material; if (m && (!(o.layers.mask & mask) || Array.isArray(m) || clipped(m) !== yes)) { away.push([o, m]); o.material = null; } });
      clipAs(yes);
      try { compiles.push(renderer.compileAsync(scene, camera)); } finally { for (const [o, m] of away) o.material = m; }
    }
  }
  dummy.geometry.dispose(); plain.dispose(); dummy.userData.clip.dispose();
  lightSets(was);
  camera.layers.mask = ALL;
  /* A program is made for where it draws: the grade draws on the page, every other step of the post into a target
     (compiled for the page, the depth of field was compiled again the first time a close-up came); and the sky's
     copy into the light it reflects (envRT), which only happens when the light first changes. */
  const post = new THREE.Scene(), onPage = new THREE.Scene(), plane = new THREE.PlaneGeometry(2, 2);
  for (const pass of composer.passes) for (const k of Object.keys(pass)) for (const m of [].concat(pass[k])) {
    if (m && m.isMaterial) { const q = new THREE.Mesh(plane, m); q.frustumCulled = false; (pass === grade ? onPage : post).add(q); } }
  compiles.push(renderer.compileAsync(post, camera));
  renderer.setRenderTarget(envRT); compiles.push(renderer.compileAsync(blitScene, blitCam));
  renderer.setRenderTarget(null); compiles.push(renderer.compileAsync(onPage, camera));
  await Promise.all(compiles); plane.dispose(); if (gone()) { dispose(); return null; }
  const texs = new Set();
  scene.traverse((o) => { for (const m of o.material ? [].concat(o.material) : []) for (const k in m) if (m[k] && m[k].isTexture) texs.add(m[k]); });
  for (const t of texs) { renderer.initTexture(t); await breathe(); if (gone()) { dispose(); return null; } }
  const still = quiet || idle;
  /* Compiled is not yet ready to draw: the GPU makes its own pipeline for a program and the kind of target it draws
     into the first time it draws (on a Mac, 20 to 70 ms each), and those came mid-scroll on a first visit, as each room
     and each hour first came into view. So each pass draws once for every set of its lamps, out of sight, into one
     pixel of the picture's own kind, with all of its objects in view and shown (the stars too); then the close-up's
     blur and the sky's copy into the light. A piece at a time, while the page is still. */
  {
    const pic = composer.readBuffer.clone(), pic2 = composer.readBuffer.clone(), envPic = envRT.clone();
    for (const t of [pic, pic2, envPic]) t.setSize(1, 1);
    for (const [mask, f] of combos) {
      await breathe(); await still(); if (gone()) { dispose(); return null; }
      camera.layers.mask = mask; lightSets(Object.assign({}, setOn, f));
      const undo = [];
      scene.traverse((o) => {
        if (o.isLight) return;
        if (!o.visible) { let lit = false; o.traverse((c) => { lit = lit || !!c.isLight; }); if (!lit) { o.visible = true; undo.push(() => { o.visible = false; }); } }
        if (o.frustumCulled) { o.frustumCulled = false; undo.push(() => { o.frustumCulled = true; }); }
      });
      renderer.setRenderTarget(pic); renderer.render(scene, camera);
      for (const u of undo) u();
    }
    lightSets(was); camera.layers.mask = ALL;
    await breathe(); await still(); if (gone()) { dispose(); return null; }
    dof.render(renderer, pic, pic2, 0, false);
    renderer.setRenderTarget(envPic); renderer.render(blitScene, blitCam);
    renderer.setRenderTarget(null);
    for (const t of [pic, pic2, envPic]) t.dispose();
  }
  if (cam) {
    await still(); if (gone()) { dispose(); return null; }
    shadows();
    await still(); if (gone()) { dispose(); return null; }
    render(cam, sky, state);
  }

  let tris = 0;
  scene.traverse((o) => {
    if (!o.isMesh || !(o.layers.mask & ALL)) return;
    tris += (o.geometry.index ? o.geometry.index.count / 3 : o.geometry.attributes.position.count / 3) * (o.isInstancedMesh ? o.count : 1);
  });
  const api = { canvas, render, show, dispose, tris, slow: false, debug: { scene, camera, renderer, composer, rooms, gtao, bloom, dof, sun, groups, level, planes, tune, cost, get res() { return { q, tunedAt, moves, shown, D, slowN }; }, setQ(v) { q = v; drawn = ''; if (lastArgs) render(...lastArgs); } } };
  return api;
}
