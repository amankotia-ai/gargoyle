import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { hero as copy } from './content';
import { loadKit } from './kit';

/* The hero, kept to its point: the headline, one line and the button under it over the sky, and the live Hill
   House standing in front of the headline, set lower in the frame than the kit's default (data-sy) so the words
   and the button keep clear of the roof. No legend, hotspots or scrubber; the house settles into view and turns
   when dragged. The words are plain HTML, so they are in the prerendered page and paint first; the scene fades
   in when its first frame is drawn. The scene starts with the systems marked .on below (lights and cameras). */
if (typeof window !== 'undefined') loadKit();

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ac = new AbortController();
    loadKit()
      .then((kit) => { if (!ac.signal.aborted) return kit.hero(el, ac.signal); })
      .catch((e) => { console.warn('[house-scene]', e); document.documentElement.classList.add('no3d'); });
    return () => ac.abort();
  }, []);

  return (
    <section className="g-hero hm-hero" ref={root} aria-labelledby="hm-h1" data-sy="-0.3">
      <div className="hm-hero__head">
        <h1 className="g-display" id="hm-h1">{copy.h1}</h1>
        <div className="hm-hero__lead">
          <p className="g-lead">{copy.lead} <span>{copy.leadQuiet}</span></p>
          <Link className="g-btn" to="/pricing"><i></i>{copy.button}</Link>
        </div>
      </div>
      <canvas className="g-hero__scene" aria-hidden="true"></canvas>
      <i hidden data-k="lights" className="on"></i>
      <i hidden data-k="cams" className="on"></i>
    </section>
  );
}
