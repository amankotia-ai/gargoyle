/* Gargoyle component behaviours, ported from design-system/components/bundle.js (version 1.1.0).
   Same behaviours, attached by the same data-g attributes and firing the same events. Two changes for React:
   - mount(root) returns a cleanup function that removes every listener, timer, observer and frame loop it
     started, so a page can unmount (route change, StrictMode double effects) without leaking.
   - an element is never bound twice: mounting the same root again first needs the previous cleanup.
   Client only: call it from useEffect (see useGargoyle.ts), never during render, so the SSR prerender keeps working. */

type Cleanup = () => void;
type Bag = Cleanup[];

const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document): T[] =>
  Array.prototype.slice.call(r.querySelectorAll(s));
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const indian = (n: number) => Math.round(n).toLocaleString('en-IN');
const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function on<K extends string>(bag: Bag, el: EventTarget, type: K, fn: (e: any) => void, opts?: AddEventListenerOptions | boolean) {
  el.addEventListener(type, fn, opts);
  bag.push(() => el.removeEventListener(type, fn, opts));
}
function loop(bag: Bag, fn: FrameRequestCallback) {
  let id = 0, alive = true;
  const f: FrameRequestCallback = (t) => { if (!alive) return; fn(t); id = requestAnimationFrame(f); };
  id = requestAnimationFrame(f);
  bag.push(() => { alive = false; cancelAnimationFrame(id); });
}

/* Single-select groups: tabs, segmented controls, swatches, view switches. */
function select(root: ParentNode, bag: Bag) {
  $$('[data-g="select"]', root).forEach((group) => {
    on(bag, group, 'click', (e: MouseEvent) => {
      const b = (e.target as Element).closest('button');
      if (!b || !group.contains(b)) return;
      $$<HTMLButtonElement>('button', group).forEach((x) => {
        const sel = x === b;
        x.classList.toggle('on', sel);
        if (x.getAttribute('role') === 'tab') x.setAttribute('aria-selected', String(sel));
        else x.setAttribute('aria-pressed', String(sel));
      });
      group.dispatchEvent(new CustomEvent('g:select', { bubbles: true, detail: { value: b.dataset.value, button: b } }));
    });
  });
}

/* Devices: hotspots and legend rows that share a data-k. Toggling one updates both. */
function devices(root: ParentNode, bag: Bag) {
  $$('[data-g="devices"]', root).forEach((scope) => {
    const st: Record<string, boolean> = {};
    const keys: string[] = [];
    $$('[data-k]', scope).forEach((el) => { const k = el.dataset.k!; if (keys.indexOf(k) < 0) keys.push(k); });
    keys.forEach((k) => { st[k] = !!scope.querySelector('[data-k="' + k + '"].on'); });
    const all = scope.querySelector<HTMLElement>('[data-g-all]');
    function sync() {
      let every = true;
      keys.forEach((k) => {
        const lit = st[k];
        every = every && lit;
        $$('[data-k="' + k + '"]', scope).forEach((el) => {
          el.classList.toggle('on', lit);
          el.setAttribute('aria-pressed', String(lit));
          const lab = el.querySelector('[data-label]');
          if (lab) lab.textContent = (lit ? el.dataset.offText : el.dataset.onText) ?? '';
        });
      });
      if (all) all.textContent = every ? 'All off' : 'All on';
      scope.dispatchEvent(new CustomEvent('g:devices', { detail: Object.assign({}, st) }));
    }
    $$('[data-k]', scope).forEach((el) => {
      on(bag, el, 'click', () => { st[el.dataset.k!] = !st[el.dataset.k!]; sync(); });
      on(bag, el, 'pointerenter', () => {
        $$('.g-hs[data-k="' + el.dataset.k + '"]', scope).forEach((h) => { if (h !== el) h.classList.add('hi'); });
      });
      on(bag, el, 'pointerleave', () => {
        $$('.g-hs[data-k="' + el.dataset.k + '"]', scope).forEach((h) => h.classList.remove('hi'));
      });
    });
    if (all) on(bag, all, 'click', () => {
      const every = keys.every((k) => st[k]);
      keys.forEach((k) => { st[k] = !every; });
      sync();
    });
    sync();
  });
}

/* Orbit scrubber: drag the track to set 0 to 359 degrees; the play button auto-rotates at 4 deg/s,
   pausing for 3.5 s after any manual input. Emits g:orbit (bubbling) with the azimuth; listens for g:orbit-set
   from the house scene. */
function orbit(root: ParentNode, bag: Bag) {
  $$('[data-g="orbit"]', root).forEach((el) => {
    const track = el.querySelector<HTMLElement>('.g-track')!, knob = el.querySelector<HTMLElement>('.g-knob')!;
    const deg = el.querySelector<HTMLElement>('.g-deg')!, play = el.querySelector<HTMLElement>('.g-play');
    let az = +(el.dataset.az || 24), playing = el.dataset.play === 'true', drag = false, hold = 0, last = 0;
    function draw() {
      knob.style.left = (az / 360 * 100).toFixed(2) + '%';
      const d = Math.round(az) % 360;
      deg.textContent = String(d).padStart(3, '0') + '°';
      track.setAttribute('aria-valuenow', String(d));
      el.dispatchEvent(new CustomEvent('g:orbit', { bubbles: true, detail: { az } }));
    }
    // The 3D scene drives the scrubber back: a drag on the house, a turn toward a device, a hover pause.
    on(bag, el, 'g:orbit-set', (e: CustomEvent) => { az = ((e.detail.az % 360) + 360) % 360; hold = performance.now() + (e.detail.hold || 3500); draw(); });
    const fromX = (x: number) => { const r = track.getBoundingClientRect(); az = clamp((x - r.left) / r.width, 0, .9999) * 360; draw(); };
    on(bag, track, 'pointerdown', (e: PointerEvent) => { drag = true; track.setPointerCapture(e.pointerId); fromX(e.clientX); });
    on(bag, track, 'pointermove', (e: PointerEvent) => { if (drag) fromX(e.clientX); });
    const up = () => { drag = false; hold = performance.now() + 3500; };
    on(bag, track, 'pointerup', up); on(bag, track, 'pointercancel', up);
    on(bag, track, 'keydown', (e: KeyboardEvent) => {
      const step = e.shiftKey ? 30 : 5;
      if (e.key === 'ArrowRight') az = (az + step) % 360; else if (e.key === 'ArrowLeft') az = (az - step + 360) % 360; else return;
      e.preventDefault(); hold = performance.now() + 3500; draw();
    });
    if (play) {
      play.classList.toggle('on', playing);
      play.setAttribute('aria-pressed', String(playing));
      on(bag, play, 'click', () => { playing = !playing; hold = 0; play.classList.toggle('on', playing); play.setAttribute('aria-pressed', String(playing)); });
    }
    const reduce = reduced();
    draw();
    loop(bag, (now) => {
      const dt = last ? Math.min((now - last) / 1000, .05) : 0; last = now;
      if (playing && !drag && now > hold && !reduce) { az = (az + dt * 4) % 360; draw(); }
    });
  });
}

/* Accordion: one open item at a time. The linked house scene (data-shots) watches the open row and walks
   its camera to that room; a legacy image set inside it would crossfade. */
function rooms(root: ParentNode, bag: Bag) {
  $$('[data-g="rooms"]', root).forEach((list) => {
    const items = $$(':scope > li', list);
    const shots = list.dataset.shots ? $$(list.dataset.shots + ' img', root) : [];
    const open = (k: number) => {
      items.forEach((x, j) => { x.classList.toggle('on', j === k); x.firstElementChild!.setAttribute('aria-expanded', String(j === k)); });
      shots.forEach((s, j) => s.classList.toggle('on', j === k));
    };
    items.forEach((li, i) => on(bag, li.firstElementChild!, 'click', () => open(i)));
    // Auto-advance every 7s while at least 40% of the list is in view, until the visitor picks a room
    if (!items.length || reduced() || !('IntersectionObserver' in window)) return;
    let timer: number | null = null, touched = false;
    const next = () => open((items.findIndex((x) => x.classList.contains('on')) + 1) % items.length);
    on(bag, list, 'click', (e: MouseEvent) => { if (e.isTrusted) { touched = true; if (timer) clearInterval(timer); timer = null; } });
    const io = new IntersectionObserver((es) => {
      es.forEach((en) => {
        if (en.isIntersecting && !touched && !timer) timer = window.setInterval(next, 7000);
        else if (!en.isIntersecting && timer) { clearInterval(timer); timer = null; }
      });
    }, { threshold: 0.4 });
    io.observe(list);
    bag.push(() => { io.disconnect(); if (timer) clearInterval(timer); });
  });
}

/* Range: mirrors its value into an <output> with a unit. */
function ranges(root: ParentNode, bag: Bag) {
  $$<HTMLInputElement>('input[type=range][data-out]', root).forEach((r) => {
    const out = root.querySelector(r.dataset.out!);
    if (!out) return;
    const unit = r.dataset.unit || '';
    const f = () => { out.textContent = indian(+r.value) + unit; };
    on(bag, r, 'input', f); f();
  });
}

/* Nav: solid after 40 px of scroll. */
function nav(root: ParentNode, bag: Bag) {
  $$('[data-g="nav"]', root).forEach((n) => {
    const f = () => n.classList.toggle('solid', window.scrollY > 40);
    on(bag, window, 'scroll', f, { passive: true }); f();
  });
}

/* Offers: two choices in a tray (role="radio" cards inside data-g="offers"); the lift slides to the chosen one.
   Arrow keys move between them; using a control inside a card chooses it. Fires g:select. */
function offers(root: ParentNode, bag: Bag) {
  $$('[data-g="offers"]', root).forEach((g) => {
    const cards = $$('[role="radio"]', g);
    function choose(c: HTMLElement, focus?: boolean) {
      g.dataset.selected = String(cards.indexOf(c));
      cards.forEach((x) => { x.setAttribute('aria-checked', String(x === c)); x.tabIndex = x === c ? 0 : -1; });
      if (focus) c.focus();
      g.dispatchEvent(new CustomEvent('g:select', { bubbles: true, detail: { value: c.dataset.value, button: c } }));
    }
    cards.forEach((c, i) => {
      on(bag, c, 'click', (e: MouseEvent) => { if (!(e.target as Element).closest('.g-tipwrap') && c.getAttribute('aria-checked') !== 'true') choose(c); });
      on(bag, c, 'input', () => { if (c.getAttribute('aria-checked') !== 'true') choose(c); });
      on(bag, c, 'keydown', (e: KeyboardEvent) => {
        if (e.target !== c) return;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(c); }
        else if (/^Arrow(Right|Down|Left|Up)$/.test(e.key)) {
          e.preventDefault();
          choose(cards[(i + (/Right|Down/.test(e.key) ? 1 : -1) + cards.length) % cards.length], true);
        }
      });
    });
    const sel = cards.filter((c) => c.getAttribute('aria-checked') === 'true')[0] || cards[0];
    if (sel) { g.dataset.selected = String(cards.indexOf(sel)); cards.forEach((x) => { x.setAttribute('aria-checked', String(x === sel)); x.tabIndex = x === sel ? 0 : -1; }); }
  });
}

/* Ruler: a range input (inside .g-ruler) drawn as ticks. Ink up to the handle, mist after it; the ticks near
   the handle rise while it is held, and settle when released. Add class "fixed" for a one-colour ruler. */
function rulers(root: ParentNode, bag: Bag) {
  const NS = 'http://www.w3.org/2000/svg';
  $$('.g-ruler', root).forEach((r) => {
    const input = r.querySelector<HTMLInputElement>('input');
    const svg = r.querySelector('svg') || r.insertBefore(document.createElementNS(NS, 'svg'), r.firstChild);
    svg.setAttribute('aria-hidden', 'true');
    const now = document.createElementNS(NS, 'path'), later = document.createElementNS(NS, 'path');
    now.setAttribute('class', 'now'); later.setAttribute('class', 'later'); svg.appendChild(now); svg.appendChild(later);
    bag.push(() => { now.remove(); later.remove(); });
    if (input && !r.querySelector('.g-ruler__handle')) {
      const h = document.createElement('div'); h.className = 'g-ruler__handle'; r.appendChild(h);
      bag.push(() => h.remove());
    }
    const reduce = reduced();
    let split = 0, heat = 0, pressed = false, raf = 0, last = 0;
    const aim = () => { if (!input) return 1; const a = +input.min || 0, b = +input.max || 100; return (+input.value - a) / (b - a); };
    const approach = (a: number, b: number, dt: number, ms: number) => { const n = b + (a - b) * Math.exp(-dt / ms); return Math.abs(b - n) < .0004 ? b : n; };
    function paint(t: number) {
      raf = 0;
      const w = r.clientWidth; if (w < 2) return;
      const dt = clamp(t - (last || t), 1, 40); last = t;
      const to = aim(), hot = pressed ? 1 : 0;
      split = reduce ? to : approach(split, to, dt, 34);
      heat = reduce ? 0 : approach(heat, hot, dt, pressed ? 40 : 76);
      const n = Math.max(20, Math.floor(w / 6));
      let a = '', b = '';
      for (let i = 0; i <= n; i++) {
        const p = i / n, x = 1 + p * (w - 2), d = (p - split) * (w - 2) / 18;
        const hgt = (i % 10 === 0 ? 29 : i % 5 === 0 ? 25 : 20) + 9 * heat * Math.exp(-d * d / 2);
        const m = 'M' + x.toFixed(2) + ' ' + (22 - hgt / 2).toFixed(2) + 'v' + hgt.toFixed(2);
        if (p <= split + 1e-5) a += m; else b += m;
      }
      now.setAttribute('d', a); later.setAttribute('d', b);
      r.style.setProperty('--at', split.toFixed(4));
      if (split !== to || heat !== hot) raf = requestAnimationFrame(paint); else last = 0;
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(paint); };
    split = aim();
    if (input) {
      on(bag, input, 'input', wake);
      on(bag, input, 'pointerdown', () => { pressed = true; r.classList.add('pressed'); wake(); });
      const up = () => { pressed = false; r.classList.remove('pressed'); wake(); };
      on(bag, input, 'pointerup', up); on(bag, input, 'pointercancel', up); on(bag, input, 'blur', up);
    }
    on(bag, window, 'resize', wake);
    bag.push(() => { if (raf) cancelAnimationFrame(raf); });
    wake();
  });
}

/* tick(el, text): set a figure's text so only the digits that changed settle in: from below when the
   number rose, from above when it fell. Use for every live money figure. */
export function tick(el: HTMLElement, text: string, dir?: number) {
  const old = el.textContent || '';
  if (old === text) return;
  if (dir == null) {
    const a = parseFloat(old.replace(/[^\d.]/g, '')) || 0, b = parseFloat(text.replace(/[^\d.]/g, '')) || 0;
    dir = b >= a ? 1 : -1;
  }
  if (old.length !== text.length || reduced()) { el.textContent = text; return; }
  el.textContent = '';
  for (let i = 0; i < text.length; i++) {
    const c = text.charAt(i);
    if (c !== old.charAt(i) && /\d/.test(c)) {
      const s = document.createElement('span'); s.className = 'g-digit'; s.textContent = c;
      s.style.setProperty('--from', (dir > 0 ? .3 : -.3) + 'em'); el.appendChild(s);
    } else el.appendChild(document.createTextNode(c));
  }
}

/* Day picker: .g-day buttons grouped in .g-week inside .g-weeks, two weeks in view. Buttons with
   data-dir="-1" and "1" page by a week. The lift follows the chosen day. Fires g:select. */
function dates(root: ParentNode, bag: Bag) {
  $$('[data-g="dates"]', root).forEach((el) => {
    const weeks = el.querySelector<HTMLElement>('.g-weeks')!;
    const prev = el.querySelector<HTMLButtonElement>('[data-dir="-1"]'), next = el.querySelector<HTMLButtonElement>('[data-dir="1"]');
    const weekEls = $$('.g-week', weeks), days = $$<HTMLButtonElement>('.g-day', weeks);
    let page = 0;
    let picked: HTMLButtonElement | undefined = days.filter((d) => d.getAttribute('aria-checked') === 'true')[0] || days.filter((d) => !d.disabled)[0];
    const lastPage = () => Math.max(0, weekEls.length - 2);
    function show(p: number) {
      page = clamp(p, 0, lastPage());
      const w = weekEls[0] ? weekEls[0].getBoundingClientRect().width + 24 : 0;
      weeks.style.setProperty('--week-x', (-page * w) + 'px');
      weekEls.forEach((wk, i) => { (wk as HTMLElement & { inert: boolean }).inert = i < page || i > page + 1; });
      if (prev) prev.disabled = page === 0;
      if (next) next.disabled = page >= lastPage();
    }
    function align() {
      if (!picked) return;
      const a = picked.getBoundingClientRect(), b = weeks.getBoundingClientRect();
      weeks.style.setProperty('--day-x', (a.left - b.left) + 'px');
      weeks.style.setProperty('--day-w', a.width + 'px');
    }
    function pick(d: HTMLButtonElement | undefined, focus?: boolean) {
      if (!d || d.disabled) return;
      if (picked) picked.setAttribute('aria-checked', 'false');
      picked = d; d.setAttribute('aria-checked', 'true');
      const w = weekEls.indexOf(d.parentElement as HTMLElement);
      if (w < page) show(w); else if (w > page + 1) show(w - 1);
      days.forEach((x) => { x.tabIndex = x === d ? 0 : -1; });
      if (focus) d.focus();
      align();
      el.dispatchEvent(new CustomEvent('g:select', { bubbles: true, detail: { value: d.dataset.value, button: d } }));
    }
    days.forEach((d) => {
      d.setAttribute('role', 'radio');
      d.setAttribute('aria-checked', String(d === picked));
      d.tabIndex = d === picked ? 0 : -1;
      on(bag, d, 'click', () => pick(d));
    });
    on(bag, weeks, 'keydown', (e: KeyboardEvent) => {
      const i = days.indexOf(document.activeElement as HTMLButtonElement), step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (i < 0 || !step) return;
      e.preventDefault();
      for (let j = i + step; j >= 0 && j < days.length; j += step) if (!days[j].disabled) { pick(days[j], true); break; }
    });
    if (prev) on(bag, prev, 'click', () => show(page - 1));
    if (next) on(bag, next, 'click', () => show(page + 1));
    const w0 = picked ? weekEls.indexOf(picked.parentElement as HTMLElement) : 0;
    show(w0 > 1 ? w0 - 1 : 0); align();
    const r0 = requestAnimationFrame(() => weeks.classList.add('ready'));
    bag.push(() => cancelAnimationFrame(r0));
    on(bag, window, 'resize', () => {
      weeks.classList.remove('ready'); show(page); align();
      requestAnimationFrame(() => weeks.classList.add('ready'));
    });
  });
}

const MOUNTED = new WeakSet<object>();

/* Attach every behaviour inside root. Returns the cleanup. */
export function mount(root?: ParentNode | null): Cleanup {
  const r: ParentNode = root || document;
  if (MOUNTED.has(r)) return () => {};
  MOUNTED.add(r);
  const bag: Bag = [];
  select(r, bag); devices(r, bag); orbit(r, bag); rooms(r, bag); ranges(r, bag); nav(r, bag);
  offers(r, bag); rulers(r, bag); dates(r, bag);
  return () => {
    for (let i = bag.length - 1; i >= 0; i--) { try { bag[i](); } catch { /* element already gone */ } }
    bag.length = 0;
    MOUNTED.delete(r);
  };
}

export const Gargoyle = { mount, tick, smooth, indian, version: '1.1.0-react' };
