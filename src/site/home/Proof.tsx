import { proof as copy } from './content';
import Chapter from './Chapter';

/* Chapter eight: the roof back on, the garden back, the house at rest at night with its cameras and path lights
   on. Beside it, design-system/components/StatGrid: figure, slate unit, a heading and one line of proof, two by
   two. Only numbers Gargoyle already states. */
export default function Proof() {
  return (
    <Chapter shot="proof" id="hm-proof">
      <h2 className="hm-ch__h" id="hm-proof">{copy.h2}</h2>
      <ol className="g-stats hm-stats">
        {copy.stats.map((s) => (
          <li key={s.cat}>
            <div className="g-stats__top"><span>{s.cat}</span><span className="g-num">{s.n}</span></div>
            <div className="g-val"><strong>{s.value}</strong><span>{s.unit}</span></div>
            <h3 className="heading">{s.h}</h3>
            <p>{s.p}</p>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
