import { proof as copy } from './content';
import Chapter from './Chapter';

/* Chapter eight: the roof back on, the garden back, the house at rest at night with its cameras and path lights
   on. Beside it, four figures, two by two: the number, its unit, a heading and one line. Only numbers Gargoyle
   already states. */
export default function Proof() {
  return (
    <Chapter shot="proof" id="hm-proof">
      <h2 className="hm-ch__h" id="hm-proof">{copy.h2}</h2>
      <ol className="g-stats hm-stats">
        {copy.stats.map((s) => (
          <li key={s.h}>
            <div className="g-val"><strong>{s.value}</strong><span>{s.unit}</span></div>
            <h3 className="heading">{s.h}</h3>
            <p>{s.p}</p>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
