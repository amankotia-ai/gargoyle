import { Link } from 'react-router-dom';
import { hero as copy } from './content';
import Chapter from './Chapter';

/* Chapter one, noon: the headline and one line under it, centred over the sky, and the house standing low in
   the frame below them (the stage behind every chapter draws it; see Story). It settles into view with a short
   turn when the page opens at the top. Under the words, the two things a visitor can do next: price their own house
   (the estimator, the page's first job) or scroll, which is the story; the link says so and starts it. */
export default function Hero() {
  return (
    <Chapter shot="hero" id="hm-h1">
      <h1 className="g-display" id="hm-h1">{copy.h1}</h1>
      <div className="hm-hero__lead">
        <p className="g-lead">{copy.lead} <span>{copy.leadQuiet}</span></p>
      </div>
      <p className="hm-hero__act">
        <Link className="g-btn" to="/pricing"><i></i>{copy.button}</Link>
        <a className="g-link" href="#hm-systems" data-goto="systems">{copy.scroll}</a>
      </p>
    </Chapter>
  );
}
