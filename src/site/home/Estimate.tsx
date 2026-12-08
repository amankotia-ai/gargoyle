import { Link } from 'react-router-dom';
import { estimate as copy } from './content';
import Chapter from './Chapter';

/* The last chapter: the price. The camera rises over the house at night with its roof off, then the house turns into
   its own plan, drawn on the night page (flat in the scene kit), named room by room the way the estimator asks
   about it. The words hold the screen while it draws itself. */
export default function Estimate() {
  return (
    <Chapter shot="plan" id="hm-estimate">
      <h2 className="hm-ch__h" id="hm-estimate">{copy.h2}</h2>
      <p className="g-lead">{copy.lead} <span>{copy.leadQuiet}</span></p>
      <h3 className="hm-ch__sub">{copy.includesTitle}</h3>
      <dl className="g-spec g-spec--first-strong">
        {copy.includes.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
      </dl>
      <Link className="g-btn" to="/pricing"><i></i>{copy.button}</Link>
    </Chapter>
  );
}
