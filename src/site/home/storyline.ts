/* The home page's storyline: where the reader is in the run of chapters, as numbers the house scene can draw from,
   and the sky colour of that moment, painted onto the page. It needs no WebGL, so the sky still turns from noon to
   night (and the words keep their contrast) when the house cannot be drawn.

   Each chapter has a hold: the stretch of scroll while it fills the screen, where the camera rests (drifting a
   little) so its words can be read. Between two holds the camera flies from one shot to the next, eased in and
   out. Scroll is smoothed with a short time constant so a mouse wheel's steps become one glide. */

/* veilN: the wash on a narrow screen (980 px and below), where the words sit at the foot, if it differs */
export interface Chapter { shot: string; time: number; veil: number; veilN?: number }
export interface StoryState {
  /* segment: chapter i, then u (0 to 1) of the way to chapter i + 1; s = i + u */
  i: number; u: number; s: number;
  /* how far through chapter i's hold (0 to 1) */
  p: number;
  /* time of day, 0 noon to 1 night, and the sky colour (0 to 1 RGB) */
  k: number; sky: [number, number, number];
  /* the chapter the reader is in (the nearer one mid-flight) */
  active: number;
}
export interface Storyline {
  shots: string[];
  chapters: HTMLElement[];
  read(): StoryState;
  /* chapter i's hold, in document scroll positions */
  hold(i: number): [number, number];
  dispose(): void;
}

/* Sky stops, time of day to page colour. Noon is the site's stone; night is the Night theme's stone, the footer's
   own ground, so the story hands over to the footer without a seam. */
const SKY: Array<[number, string]> = [
  [0, '#e8e5de'], [0.15, '#e8e4dc'], [0.38, '#e6d6c3'], [0.62, '#5e5963'], [0.86, '#23262d'], [1, '#161715'],
];
const rgb = (h: string): [number, number, number] => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const STOPS = SKY.map(([k, h]) => ({ k, c: rgb(h) }));
export function skyAt(k: number): [number, number, number] {
  let i = 0;
  while (i < STOPS.length - 2 && k > STOPS[i + 1].k) i++;
  const a = STOPS[i], b = STOPS[i + 1], t = Math.min(1, Math.max(0, (k - a.k) / (b.k - a.k)));
  return [0, 1, 2].map((j) => a.c[j] + (b.c[j] - a.c[j]) * t) as [number, number, number];
}
export const skyCss = (c: [number, number, number]) => `rgb(${c.map((v) => Math.round(v * 255)).join(',')})`;
const lum = (c: [number, number, number]) => 0.2126 * c[0] ** 2.2 + 0.7152 * c[1] ** 2.2 + 0.0722 * c[2] ** 2.2;
const ease = (t: number) => t * t * (3 - 2 * t);

export function storyline(root: HTMLElement, defs: Chapter[]): Storyline {
  const chapters = [...root.querySelectorAll<HTMLElement>('[data-shot]')];
  const shots = chapters.map((el) => el.dataset.shot || 'hero');
  const def = (i: number) => defs.find((d) => d.shot === shots[i]) || defs[0];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = window.matchMedia('(max-width: 980px)');
  const veilOf = (d: Chapter) => (narrow.matches && d.veilN != null ? d.veilN : d.veil);
  const nav = document.querySelector<HTMLElement>('.g-nav');
  let a: number[] = [], b: number[] = [];
  let y = window.scrollY, ys = y, raf = 0, lastT = 0, tone = '';
  let state: StoryState = { i: 0, u: 0, s: 0, p: 0, k: 0, sky: skyAt(0), active: 0 };

  /* Holds, in document scroll positions: from when a chapter's top is a tenth of a screen below the top of the
     window to when its bottom is a tenth above the bottom. A chapter shorter than that holds at its middle. */
  const measure = () => {
    const vh = window.innerHeight;
    a = []; b = [];
    chapters.forEach((el, i) => {
      const r = el.getBoundingClientRect(), top = r.top + window.scrollY;
      let s = top - vh * 0.1, e = top + r.height - vh * 0.9;
      if (e < s) s = e = (s + e) / 2;
      if (i === 0) s = Math.min(s, 0);
      a.push(s); b.push(e);
    });
  };

  const at = (yy: number): StoryState => {
    const n = chapters.length;
    let i = 0, u = 0, p = 0;
    if (yy >= b[n - 1]) { i = n - 1; p = yy >= a[n - 1] ? 1 : 0; }
    else {
      while (i < n - 1 && yy > b[i] && yy >= a[i + 1]) i++;
      if (yy <= b[i]) p = b[i] > a[i] ? Math.max(0, (yy - a[i]) / (b[i] - a[i])) : 0.5;
      else { u = ease(Math.min(1, (yy - b[i]) / Math.max(1, a[i + 1] - b[i]))); p = 1; }
    }
    if (reduce) { if (u >= 0.5) { i += 1; p = 0; } u = 0; }
    const d0 = def(i), d1 = def(Math.min(n - 1, i + 1));
    const k = d0.time + (d1.time - d0.time) * u, veil = veilOf(d0) + (veilOf(d1) - veilOf(d0)) * u;
    const sky = skyAt(k);
    paint(sky, veil);
    return { i, u, s: i + u, p, k, sky, active: u < 0.5 ? i : i + 1 };
  };

  const paint = (sky: [number, number, number], veil: number) => {
    root.style.setProperty('--sky', skyCss(sky));
    /* the wash behind the words: the sky itself by day and by night, a deeper shade of it around dusk, so slate
       words keep their contrast on the mid-tone dusk sky and the night wash still meets the footer without a seam */
    const l = lum(sky), clamp01 = (x: number) => Math.min(1, Math.max(0, x));
    const d = 1 - 0.38 * clamp01((0.3 - l) / 0.2) * clamp01((l - 0.005) / 0.03);
    root.style.setProperty('--wash', skyCss(sky.map((v) => v * d) as [number, number, number]));
    root.style.setProperty('--veil-o', veil.toFixed(3));
    const t = lum(sky) < 0.2 ? 'dark' : 'light';
    if (t !== tone) {
      tone = t; root.dataset.tone = t;
      const marks = root.querySelector<HTMLElement>('.hm-marks');
      if (marks) marks.dataset.theme = t;
      if (nav) { if (t === 'dark') nav.dataset.theme = 'dark'; else nav.removeAttribute('data-theme'); }
    }
  };

  const frame = (now: number) => {
    const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016;
    lastT = now;
    ys += (y - ys) * (1 - Math.exp(-dt / 0.1));
    if (Math.abs(y - ys) < 0.5) ys = y;
    state = at(ys);
    raf = ys !== y ? requestAnimationFrame(frame) : 0;
    if (!raf) lastT = 0;
  };
  const onScroll = () => {
    y = window.scrollY;
    if (reduce) { ys = y; state = at(ys); return; }
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const onResize = () => { measure(); y = ys = window.scrollY; state = at(ys); };

  measure(); state = at(ys);
  root.classList.add('live');
  /* ?gdebug: the holds and the state on window, to scroll to a keyframe exactly */
  if (/[?&]gdebug\b/.test(location.search)) {
    (window as unknown as { __story: unknown }).__story = { holds: () => ({ a, b }), read: () => state, shots };
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  const ro = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null;
  ro?.observe(root);
  /* fonts change line breaks, so chapter heights, once they land */
  document.fonts?.ready.then(() => { if (raf !== -1) onResize(); });

  return {
    shots, chapters,
    read: () => state,
    hold: (i: number) => [a[i] ?? 0, b[i] ?? 0],
    dispose() {
      cancelAnimationFrame(raf); raf = -1;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
      root.classList.remove('live');
      if (nav) nav.removeAttribute('data-theme');
    },
  };
}
