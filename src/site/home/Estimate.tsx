import { Link } from 'react-router-dom';
import Head from './Head';
import { estimate as copy, process } from './content';

/* The estimator's place on the home page (design-system/01-layout.md, step 5) on cream: what an estimate
   holds and the way into it, then design-system/components/Timeline, the four steps from visit to lived-in. */
export default function Estimate() {
  return (
    <section className="g-section g-section--cream" aria-labelledby="hm-estimate">
      <Head id="hm-estimate" h2={copy.h2} lead={copy.lead} quiet={copy.leadQuiet} />
      <div className="g-grid hm-inc">
        <h3 className="heading">{copy.includesTitle}</h3>
        <dl className="g-spec">
          {copy.includes.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
        </dl>
        <Link className="g-btn" to="/pricing"><i></i>{copy.button}</Link>
      </div>
      <div className="g-timeline hm-timeline">
        <h3 className="heading">{process.title}</h3>
        <ol className="g-rail" aria-label="From first visit to lived-in house">
          {process.steps.map(([b, s]) => (
            <li key={b}><i className="dot"></i><b>{b}</b><span>{s}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
