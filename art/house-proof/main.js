/* The proof page: the live house (src/site/scene/live/live.js, the same module the home page draws "How it works"
   with) alone under that chapter's camera, with a slider for the camera's drift across the chapter. For tuning the
   house without scrolling the home page to it. */
import { live } from '../../src/site/scene/live/live.js';

/* the process shot, as the engine's shotCam builds it: a 14 degree drift over the chapter, the target pushed to
   (sx, sy) on screen so the words have the left of the page */
const SH = { tgt: [-.9, .4, .3], az: 310, r: 25, h: 29, fov: 30, sx: .36, syN: .3, kAsp: 1.2, drift: 14 };
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function shot(p) {
  const asp = innerWidth / innerHeight, need = Math.max(1, SH.kAsp / asp), w = ss(.8, 1.2, asp);
  const az = (SH.az + SH.drift * (p - .5)) * Math.PI / 180, r = SH.r * need;
  return { eye: [SH.tgt[0] + r * Math.sin(az), SH.h, SH.tgt[2] + r * Math.cos(az)], tgt: SH.tgt, fov: SH.fov * Math.PI / 180, sx: SH.sx * w, sy: SH.syN * (1 - w) };
}

const anchor = document.createElement('div'); anchor.style.cssText = 'position:fixed;inset:0'; document.body.prepend(anchor);
const S = await live(anchor, { cam: shot(.5) });
Object.assign(S.canvas.style, { position: 'fixed', inset: '0', width: '100vw', height: '100vh' });
S.show(1);

const PAGE = [22 / 255, 23 / 255, 21 / 255];
const slider = document.getElementById('p'), play = document.getElementById('play'), stat = document.getElementById('stat');
const bytes = () => performance.getEntriesByType('resource').filter((r) => /\/house\//.test(r.name)).reduce((s, r) => s + (r.encodedBodySize || r.transferSize || 0), 0);
let t0 = performance.now(), frames = 0, last = t0;
(function loop(now) {
  requestAnimationFrame(loop);
  if (play.checked) slider.value = (.5 + .5 * Math.sin((now - t0) / 9000)).toFixed(3);
  if (!window.__free) { if (S.render(shot(+slider.value), PAGE)) frames++; }   // __free: a debug hook that leaves the camera alone
  if (now - last > 1000) { const fps = frames * 1000 / (now - last); frames = 0; last = now;
    stat.textContent = `${Math.round(S.tris / 1000)}k triangles · ${(bytes() / 1048576).toFixed(1)} MB loaded · ${fps.toFixed(0)} frames drawn a second`; }
})(performance.now());
document.getElementById('load').style.opacity = 0;
window.__proof = S.debug;
