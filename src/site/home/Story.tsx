import { useEffect, useRef } from 'react';
import { loadKit } from './kit';
import { storyline } from './storyline';
import { CHAPTERS } from './Chapter';
import { systems, rooms, night, planMarks } from './content';
import { SYSTEM_KEYS } from './Systems';
import Hero from './Hero';
import Systems from './Systems';
import Rooms from './Rooms';
import Night from './Night';
import Process from './Process';
import Estimate from './Estimate';
import Proof from './Proof';
import Journal from './Journal';

/* The home page as one story around one house. The stage (the house scene, the wash behind the words and the
   labels pinned to the house) sticks to the screen for the whole page; the chapters scroll over it. The scene kit
   adds its own canvas to the stage when it starts, so the prerendered page carries the sky and no empty canvas. The storyline
   turns scroll into chapter, flight and time of day and paints the sky; the scene kit reads it each frame to fly
   the camera, turn noon to night, dissolve and return the surroundings, open the roof, and switch the systems.
   The visitor can work the house too: a switch beside the device in view, the thing itself on the house, and the
   scenes by name in the Good night chapter (the scene kit listens for data-tap and data-scene).
   Everything readable is plain HTML in the chapters, so it is in the prerendered page and paints first.
   After the hero, a chapter's words keep the bottom left of the screen while it holds it (home.css).
   Holds are for reading and flights are for watching: while the camera flies between two chapters their words
   and the wash step aside (storyline). */
if (typeof window !== 'undefined') loadKit();

/* Labels pinned to the house. A room chapter's labels name its devices by type; also, a second label that shows
   only in its device's close-up. Good night's are notes that show as each thing happens (at, how far the scene has
   run; sc, the scene they belong to); a quiet one says something went off, so its dot is not lit. */
const MARKS: Array<{ ch: string; k: string; label: string; n?: number; side?: string; also?: boolean; at?: number; quiet?: boolean; sc?: string }> = [
  ...systems.cards.map((c) => ({ ch: 'systems', k: SYSTEM_KEYS[c.id], label: c.title, n: Number(c.n) })),
  ...rooms.items.flatMap((r) => r.devices.flatMap((d) => [
    { ch: r.shot, k: d.k, label: d.type },
    ...('also' in d && d.also ? [{ ch: r.shot, k: d.also[0], label: d.also[1], also: true }] : []),
  ])),
  ...night.marks.map((m) => ({ ch: 'night', ...m })),
  ...planMarks.map(([k, label]) => ({ ch: 'plan', k, label })),
];

export default function Story() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const line = storyline(el, CHAPTERS);
    const stage = el.querySelector<HTMLElement>('.hm-stage');
    const ac = new AbortController();
    if (stage) {
      loadKit()
        .then((kit) => { if (!ac.signal.aborted) return kit.story(stage, line, ac.signal); })
        .catch((e) => { console.warn('[house-scene]', e); document.documentElement.classList.add('no3d'); });
    }

    /* A link to a chapter (the hero's invitation to scroll): the next chapter along is a flight there, smooth, so
       the camera's move is seen; any other is a cut. A toured chapter opens on its own shot, the rest in the
       middle of their hold. */
    const go = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-goto]');
      const i = a ? line.shots.indexOf(a.dataset.goto || '') : -1;
      if (!a || i < 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const [from, to] = line.hold(i), tour = line.chapters[i].classList.contains('hm-ch--tour');
      const top = i === 0 ? 0 : tour ? from + 2 : (from + to) / 2, here = line.read().active;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (Math.abs(i - here) === 1 && !reduce) window.scrollTo({ top, behavior: 'smooth' });
      else line.jump(top);
    };
    el.addEventListener('click', go);
    return () => { ac.abort(); el.removeEventListener('click', go); line.dispose(); };
  }, []);

  return (
    <div className="hm-story" ref={root}>
      <div className="hm-stage" aria-hidden="true">
        <div className="hm-stage__veil"></div>
        <div className="hm-marks" data-tone="">
          {MARKS.map((m) => (
            <span className={`hm-mark off${m.n ? ' hm-mark--n' : ''}${m.side === 'l' ? ' hm-mark--l' : ''}${m.quiet ? ' hm-mark--q' : ''}`} key={`${m.ch}-${m.k}`}
              data-ch={m.ch} data-mark={m.k} data-also={m.also ? '' : undefined} data-at={m.at} data-sc={m.sc}>
              <span className="hm-mark__pin">{m.n ? <b>{m.n}</b> : <i></i>}<em>{m.label}</em></span>
            </span>
          ))}
        </div>
      </div>
      <div className="hm-chapters">
        <Hero />
        <Systems />
        <Rooms />
        <Night />
        <Process />
        <Proof />
        <Journal />
        <Estimate />
      </div>
    </div>
  );
}
