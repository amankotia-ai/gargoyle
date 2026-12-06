import { Link } from 'react-router-dom';
import Head from './Head';
import { systems as copy } from './content';
import { SystemDrawing } from '../design/SystemDrawing';

/* design-system/components/SystemCards: five systems in five columns; each line drawing (design/SystemDrawing)
   acts out its system on hover. Each card leads to its section on /solutions. */

export default function Systems() {
  return (
    <section className="g-section" aria-labelledby="hm-systems">
      <Head id="hm-systems" h2={copy.h2} lead={copy.lead} quiet={copy.leadQuiet} />
      <ol className="g-systems">
        {copy.cards.map((c) => (
          <li key={c.id}>
            <Link className="g-hoverable" to={`/solutions#${c.id}`}>
              <div className="g-systems__top"><span>{c.n}</span><span>{c.codes}</span></div>
              <SystemDrawing id={c.id} />
              <h3 className="heading">{c.title}</h3>
              <dl className="g-spec">
                {c.spec.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
              </dl>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
