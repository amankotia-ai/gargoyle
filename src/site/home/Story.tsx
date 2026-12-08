import { useEffect, useRef } from 'react';
import { loadKit } from './kit';
import { storyline } from './storyline';
import { CHAPTERS } from './Chapter';
import { systems, rooms, planMarks } from './content';
import { SYSTEM_KEYS } from './Systems';
import Hero from './Hero';
import Systems from './Systems';
import Rooms from './Rooms';
import Process from './Process';
import Estimate from './Estimate';
import Proof from './Proof';
import Journal from './Journal';

/* The home page as one story around one house. The stage (the house scene, the wash behind the words and the
   labels pinned to the house) sticks to the screen for the whole page; the chapters scroll over it. The scene kit
   adds its own canvas to the stage when it starts, so the prerendered page carries the sky and no empty canvas. The storyline
   turns scroll into chapter, flight and time of day and paints the sky; the scene kit reads it each frame to fly
   the camera, turn noon to night, dissolve and return the surroundings, open the roof, and switch the systems.
   Everything readable is plain HTML in the chapters, so it is in the prerendered page and paints first. */
if (typeof window !== 'undefined') loadKit();

/* Labels pinned to the house. A room chapter's labels name its devices by type; also, a second label that shows
   only in its device's close-up. */
const MARKS: Array<{ ch: string; k: string; label: string; n?: number; side?: string; also?: boolean }> = [
  ...systems.cards.map((c) => ({ ch: 'systems', k: SYSTEM_KEYS[c.id], label: c.title, n: Number(c.n) })),
  ...rooms.items.flatMap((r) => r.devices.flatMap((d) => [
    { ch: r.shot, k: d.k, label: d.type },
    ...('also' in d && d.also ? [{ ch: r.shot, k: d.also[0], label: d.also[1], also: true }] : []),
  ])),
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
    return () => { ac.abort(); line.dispose(); };
  }, []);

  return (
    <div className="hm-story" ref={root}>
      <div className="hm-stage" aria-hidden="true">
        <div className="hm-stage__veil"></div>
        <div className="hm-marks">
          {MARKS.map((m) => (
            <span className={`hm-mark off${m.n ? ' hm-mark--n' : ''}${m.side === 'l' ? ' hm-mark--l' : ''}`} key={`${m.ch}-${m.k}`} data-ch={m.ch} data-mark={m.k} data-also={m.also ? '' : undefined}>
              <span className="hm-mark__pin">{m.n ? <b>{m.n}</b> : <i></i>}<em>{m.label}</em></span>
            </span>
          ))}
        </div>
      </div>
      <div className="hm-chapters">
        <Hero />
        <Systems />
        <Rooms />
        <Process />
        <Proof />
        <Journal />
        <Estimate />
      </div>
    </div>
  );
}
