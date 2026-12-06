import { proof as copy } from './content';

/* design-system/components/StatGrid: big figure, slate unit, a heading and one line of proof, two by two in
   columns 5 to 12 beside its sentence (design-system/01-layout.md). Only numbers Gargoyle already states. */
export default function Proof() {
  return (
    <section className="g-section hm-proof" aria-labelledby="hm-proof">
      <div className="g-grid">
        <h2 className="g-lead hm-proof__h" id="hm-proof">{copy.h2}</h2>
        <ol className="g-stats">
          {copy.stats.map((s) => (
            <li className="g-hoverable" key={s.cat}>
              <div className="g-stats__top"><span>{s.cat}</span><span className="g-num">{s.n}</span></div>
              <div className="g-val"><strong>{s.value}</strong><span>{s.unit}</span></div>
              <h3 className="heading">{s.h}</h3>
              <p>{s.p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
