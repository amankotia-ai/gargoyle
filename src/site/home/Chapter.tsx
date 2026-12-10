import type { CSSProperties, ReactNode } from 'react';
import { skyAt, skyCss, type Chapter as ChapterDef } from './storyline';

/* The home page's chapters, top to bottom, and the moment of the day each one is set in (0 noon, 1 night).
   The camera for each lives in the scene kit (SHOTS in scene/house-scene.js, by the same name). veil is the wash
   behind the words on the side of the screen they sit on: none over the hero, whose words are centred over the
   open sky above the house. The day runs in order: warm afternoon light on the house as you arrive, late sun at
   the door, which turns to dusk while that chapter is
   read (time2, the moment it ends on) so that you come home as the light goes; dusk in the living room; the last
   light over the garden; night at the bedroom; and Good night, when the house goes to bed. After that the day is
   over and the page is about the service. The last light leaves the horizon over the closing chapters (the sky's
   stops are in storyline.ts) and the estimate closes the story on the Night page itself, as the house turns into
   its own plan. */
export const CHAPTERS: ChapterDef[] = [
  { shot: 'hero', time: 0.18, veil: 0, light: true },
  { shot: 'systems', time: 0.22, veil: 1, light: true },
  { shot: 'entrance', time: 0.38, time2: 0.5, veil: 1 },
  { shot: 'living', time: 0.62, veil: 1 },
  { shot: 'garden', time: 0.78, veil: 1 },
  { shot: 'bedroom', time: 0.88, veil: 1 },
  { shot: 'night', time: 0.94, veil: 1 },
  { shot: 'process', time: 1, veil: 1 },
  { shot: 'proof', time: 0.93, veil: 1 },
  { shot: 'journal', time: 0.97, veil: 1 },
  { shot: 'plan', time: 1, veil: 1 },
];

/* One chapter: its words light (Night tokens) on a dark wash, or dark on a pale one (light, above), and, until the
   storyline takes over the sky, a ground of that moment's colour, so the words read before any script runs.
   beats: a toured chapter's close-ups. Each adds scroll to the chapter, and its words stay on screen throughout. */
export default function Chapter({ shot, id, className, beats, children }: {
  shot: string; id: string; className?: string; beats?: number; children: ReactNode;
}) {
  const def = CHAPTERS.find((c) => c.shot === shot) || CHAPTERS[0], time = def.time;
  const style = { '--ch-sky': skyCss(skyAt(time)), ...(beats ? { '--beats': beats } : null) } as CSSProperties;
  return (
    <section
      className={`hm-ch hm-ch--${shot}${beats ? ' hm-ch--tour' : ''}${className ? ` ${className}` : ''}`}
      data-shot={shot}
      data-theme={def.light ? 'light' : 'dark'}
      style={style}
      aria-labelledby={id}
    >
      <div className="hm-ch__body">{children}</div>
    </section>
  );
}
