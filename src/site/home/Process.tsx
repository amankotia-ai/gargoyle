import { process } from './content';
import Chapter from './Chapter';

/* Chapter seven: how it happens. The camera rises from the garden and the roof lifts away, and the house turns as
   a lit plan while the four steps from first visit to lived-in are read. */
export default function Process() {
  return (
    <Chapter shot="process" id="hm-process">
      <h2 className="hm-ch__h" id="hm-process">{process.title}</h2>
      <ol className="hm-rail" aria-label="From first visit to lived-in house">
        {process.steps.map(([b, s], i) => (
          <li key={b}><i className="dot"></i><span className="hm-rail__n">{String(i + 1).padStart(2, '0')}</span><b>{b}</b><span>{s}</span></li>
        ))}
      </ol>
    </Chapter>
  );
}
