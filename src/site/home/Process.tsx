import { process } from './content';
import Chapter from './Chapter';

/* Chapter seven: how it happens. The camera rises from the garden and the roof lifts away, and the house turns as
   a lit plan while the four steps from first visit to lived-in are read. On a wide screen the house here is drawn
   live, its ground floor furnished and its garden planted round it (scene/live), over the story's own picture. */
export default function Process() {
  return (
    <Chapter shot="process" id="hm-process">
      <h2 className="hm-ch__h" id="hm-process">{process.title}</h2>
      <ol className="hm-rail" aria-label="From first visit to lived-in house">
        {process.steps.map(([b, s]) => (
          <li key={b}><i className="dot"></i><b>{b}</b><span>{s}</span></li>
        ))}
      </ol>
    </Chapter>
  );
}
