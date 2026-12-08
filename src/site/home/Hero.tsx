import { hero as copy } from './content';
import Chapter from './Chapter';

/* Chapter one, noon: the headline and one line under it, centred over the sky, and the house standing low in
   the frame below them (the stage behind every chapter draws it; see Story). It settles into view with a short
   turn when the page opens at the top. */
export default function Hero() {
  return (
    <Chapter shot="hero" id="hm-h1">
      <h1 className="g-display" id="hm-h1">{copy.h1}</h1>
      <div className="hm-hero__lead">
        <p className="g-lead">{copy.lead} <span>{copy.leadQuiet}</span></p>
      </div>
    </Chapter>
  );
}
