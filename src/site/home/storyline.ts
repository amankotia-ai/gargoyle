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
  /* time of day, 0 noon to 1 night, and the sky colour (0 to 1 RGB): sky overhead, sky2 at the horizon */
  k: number; sky: [number, number, number]; sky2: [number, number, number];
  /* the chapter the reader is in (the nearer one mid-flight) */
  active: number;
}
export interface Storyline {
  shots: string[];
  chapters: HTMLElement[];
  read(): StoryState;
  /* chapter i's hold, in document scroll positions */
  hold(i: number): [number, number];
  /* go straight to a scroll position: a cut, not a flight through every chapter on the way */
  jump(y: number): void;
  dispose(): void;
}

/* Sky stops, time of day to page colour: the sky overhead, and the sky at the horizon. Noon is the site's stone,
   top to bottom; night is the Night theme's stone, the footer's own ground, so the story hands over to the footer
   without a seam. Between them the day ends as days do: the horizon warms to apricot at golden hour and burns down
   through rose to an ember under a blue dusk, then goes out. Overhead keeps the old stops' lightness, so the words
   on it keep their contrast. */
const SKY: Array<[number, string, string]> = [
  [0, '#e8e5de', '#e8e5de'], [0.15, '#e8e4dc', '#ebe5d9'], [0.38, '#e6d6c3', '#f6c592'], [0.5, '#a99b9c', '#ee9d6c'],
  [0.62, '#555a6d', '#c67a5c'], [0.76, '#30364a', '#6d5560'], [0.86, '#22262f', '#333a4e'], [0.94, '#1a1c1f', '#20242c'], [1, '#161715', '#161715'],
];
const rgb = (h: string): [number, number, number] => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const STOPS = SKY.map(([k, h, h2]) => ({ k, c: rgb(h), c2: rgb(h2) }));
function stopAt(k: number, key: 'c' | 'c2'): [number, number, number] {
  let i = 0;
  while (i < STOPS.length - 2 && k > STOPS[i + 1].k) i++;
  const a = STOPS[i], b = STOPS[i + 1], t = Math.min(1, Math.max(0, (k - a.k) / (b.k - a.k)));
  return [0, 1, 2].map((j) => a[key][j] + (b[key][j] - a[key][j]) * t) as [number, number, number];
}
export const skyAt = (k: number) => stopAt(k, 'c');
export const horizonAt = (k: number) => stopAt(k, 'c2');
export const skyCss = (c: [number, number, number]) => `rgb(${c.map((v) => Math.round(v * 255)).join(',')})`;
const lum = (c: [number, number, number]) => 0.2126 * c[0] ** 2.2 + 0.7152 * c[1] ** 2.2 + 0.0722 * c[2] ** 2.2;
const ease = (t: number) => t * t * (3 - 2 * t);
const step = (a: number, b: number, x: number) => ease(Math.min(1, Math.max(0, (x - a) / (b - a))));

export function storyline(root: HTMLElement, defs: Chapter[]): Storyline {
  const chapters = [...root.querySelectorAll<HTMLElement>('[data-shot]')];
  const bodies = chapters.map((el) => el.querySelector<HTMLElement>('.hm-ch__body'));
  const shots = chapters.map((el) => el.dataset.shot || 'hero');
  const def = (i: number) => defs.find((d) => d.shot === shots[i]) || defs[0];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = window.matchMedia('(max-width: 980px)');
  const veilOf = (d: Chapter) => (narrow.matches && d.veilN != null ? d.veilN : d.veil);
  const nav = document.querySelector<HTMLElement>('.g-nav');
  /* whatever sits on the sky takes its tone: the labels on the house */
  const toned = [...root.querySelectorAll<HTMLElement>('[data-tone]')];
  const shownO = chapters.map(() => -1);
  const painted: Record<string, string> = {};
  let a: number[] = [], b: number[] = [];
  let y = window.scrollY, ys = y, raf = 0, lastT = 0, tone = '', cut = 0;
  let state: StoryState = { i: 0, u: 0, s: 0, p: 0, k: 0, sky: skyAt(0), sky2: horizonAt(0), active: 0 };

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

  /* A chapter's words: there while it holds the screen, gone while the camera flies. Only opacity changes; the
     words still move by scrolling alone. */
  const fade = (j: number, o: number) => {
    const el = bodies[j], v = Math.round(o * 100) / 100;
    if (!el || shownO[j] === v) return;
    shownO[j] = v; el.style.opacity = v === 1 ? '' : String(v);
  };

  const at = (yy: number): StoryState => {
    const n = chapters.length;
    /* t: how far through the flight to the next chapter, evenly; u: the same, eased, for the camera */
    let i = 0, u = 0, t = 0, p = 0;
    if (yy >= b[n - 1]) { i = n - 1; p = yy >= a[n - 1] ? 1 : 0; }
    else {
      while (i < n - 1 && yy > b[i] && yy >= a[i + 1]) i++;
      if (yy <= b[i]) p = b[i] > a[i] ? Math.max(0, (yy - a[i]) / (b[i] - a[i])) : 0.5;
      else { t = Math.min(1, (yy - b[i]) / Math.max(1, a[i + 1] - b[i])); u = ease(t); p = 1; }
    }
    if (reduce) { if (u >= 0.5) { i += 1; p = 0; } u = t = 0; }
    const j = Math.min(n - 1, i + 1), d0 = def(i), d1 = def(j);
    const k = d0.time + (d1.time - d0.time) * u;
    /* A flight is for watching. The words of the chapter being left fade as it starts and the next chapter's fade
       in as it lands, and the wash behind them goes and comes back with them, so the camera's move from one
       chapter to the next is seen edge to edge. With reduced motion nothing fades: the chapters cut. */
    const out = 1 - step(0.04, 0.42, t), inn = step(0.58, 0.96, t);
    const veil = j === i ? veilOf(d0) : veilOf(d0) * out + veilOf(d1) * inn;
    if (!reduce) chapters.forEach((_, c) => fade(c, c === i ? (j === i ? 1 : out) : c === j ? inn : 0));
    const sky = skyAt(k), sky2 = horizonAt(k);
    paint(sky, sky2, veil);
    return { i, u, s: i + u, p, k, sky, sky2, active: u < 0.5 ? i : j };
  };

  const paint = (sky: [number, number, number], sky2: [number, number, number], veil: number) => {
    /* written only when they change: a new value on the root restyles every chapter under it */
    const put = (name: string, v: string) => { if (painted[name] !== v) { painted[name] = v; root.style.setProperty(name, v); } };
    put('--sky', skyCss(sky));
    put('--sky2', skyCss(sky2));
    /* the wash behind the words: the sky itself by day and by night, a deeper shade of it around dusk, so slate
       words keep their contrast on the mid-tone dusk sky and the night wash still meets the footer without a seam */
    const l = lum(sky), clamp01 = (x: number) => Math.min(1, Math.max(0, x));
    const d = 1 - 0.5 * clamp01((0.3 - l) / 0.2) * clamp01((l - 0.008) / 0.03);
    put('--wash', skyCss(sky.map((v) => v * d) as [number, number, number]));
    put('--veil-o', veil.toFixed(2));
    const t = lum(sky) < 0.2 ? 'dark' : 'light';
    if (t !== tone) {
      tone = t; root.dataset.tone = t;
      toned.forEach((el) => { el.dataset.theme = t; });
      if (nav) { if (t === 'dark') nav.dataset.theme = 'dark'; else nav.removeAttribute('data-theme'); }
    }
  };

  const set = (s: StoryState) => { state = s; };
  const frame = (now: number) => {
    const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016;
    lastT = now;
    ys += (y - ys) * (1 - Math.exp(-dt / 0.1));
    if (Math.abs(y - ys) < 0.5) ys = y;
    set(at(ys));
    raf = ys !== y ? requestAnimationFrame(frame) : 0;
    if (!raf) lastT = 0;
  };
  const onScroll = () => {
    y = window.scrollY;
    if (reduce) { ys = y; set(at(ys)); return; }
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const onResize = () => { measure(); y = ys = window.scrollY; set(at(ys)); };
  /* A cut: the page goes straight there and the picture dissolves back in from the sky, instead of the camera
     racing through every chapter on the way. */
  const jump = (to: number) => {
    window.scrollTo({ top: Math.max(0, to), behavior: 'instant' as ScrollBehavior });
    y = ys = window.scrollY; set(at(ys));
    if (reduce) return;
    root.classList.add('cut'); cancelAnimationFrame(cut);
    cut = requestAnimationFrame(() => { cut = requestAnimationFrame(() => root.classList.remove('cut')); });
  };
  /* Words that are tabbed to are words on screen: when the keyboard lands in a chapter whose words have not faded
     in yet, the page goes to that chapter's hold. A click never moves the page. */
  const onFocus = (e: FocusEvent) => {
    const el = e.target as HTMLElement, c = chapters.findIndex((ch) => ch.contains(el));
    if (reduce || c < 0 || !el.matches(':focus-visible')) return;
    const now = window.scrollY;
    if (now < a[c] || now > b[c]) window.scrollTo({ top: Math.min(b[c], Math.max(a[c], now)), behavior: 'instant' as ScrollBehavior });
  };

  measure(); state = at(ys);
  root.classList.add('live');
  /* ?gdebug: the holds and the state on window, to scroll to a keyframe exactly */
  if (/[?&]gdebug\b/.test(location.search)) {
    (window as unknown as { __story: unknown }).__story = { holds: () => ({ a, b }), read: () => state, shots, jump };
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  root.addEventListener('focusin', onFocus);
  const ro = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null;
  ro?.observe(root);
  /* fonts change line breaks, so chapter heights, once they land */
  document.fonts?.ready.then(() => { if (raf !== -1) onResize(); });

  return {
    shots, chapters,
    read: () => state,
    hold: (i: number) => [a[i] ?? 0, b[i] ?? 0],
    jump,
    dispose() {
      cancelAnimationFrame(raf); cancelAnimationFrame(cut); raf = -1;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      root.removeEventListener('focusin', onFocus);
      ro?.disconnect();
      bodies.forEach((el) => { if (el) el.style.opacity = ''; });
      root.classList.remove('live', 'cut');
      if (nav) nav.removeAttribute('data-theme');
    },
  };
}
