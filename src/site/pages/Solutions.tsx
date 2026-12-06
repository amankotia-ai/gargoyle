import { useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useGargoyle } from '../design/useGargoyle';
import { meta, head, rooms, parts, lighting, why, close } from '../solutions/content';
import SystemCards from '../solutions/SystemCards';
import RoomScenes from '../solutions/RoomScenes';
import SpecList from '../services/SpecList';
import { solutionsCss } from '../solutions/styles';

/* /solutions: what Gargoyle installs. The five systems, the house room by room (live scene), the parts
   that tie them together, then the choices: three ways to light a room and why Apple Home only.
   Ends on a consultation (/contact), with the estimator (/pricing) beside it. */
export default function Solutions() {
  const root = useRef<HTMLDivElement>(null);
  useGargoyle(root);

  return (
    <div ref={root}>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
      </Helmet>
      <style dangerouslySetInnerHTML={{ __html: solutionsCss }} />

      {/* The five systems */}
      <section className="g-section" aria-labelledby="solutions-title">
        <div className="g-grid g-head so-head">
          <h1 id="solutions-title" className="g-display">{head.title}</h1>
          <p className="g-lead">{head.lead} <span>{head.leadProof}</span></p>
        </div>
        <SystemCards />
      </section>

      {/* Room by room, with the live house */}
      <section className="g-section g-section--cream" aria-labelledby="rooms-title">
        <div className="g-grid g-head">
          <h2 id="rooms-title" className="g-display">{rooms.title}</h2>
          <p className="g-lead">{rooms.lead} <span>{rooms.leadProof}</span></p>
        </div>
        <RoomScenes />
      </section>

      {/* Sensors, sound, hubs */}
      <section className="g-section" aria-labelledby="parts-title">
        <div className="g-grid g-head">
          <h2 id="parts-title" className="g-display">{parts.title}</h2>
          <p className="g-lead">{parts.lead} <span>{parts.leadProof}</span></p>
        </div>
        <ol className="g-grid so-cols">
          {parts.list.map((p) => (
            <li key={p.n}>
              <div className="so-top"><span>{p.n}</span></div>
              <h3 className="heading">{p.name}</h3>
              <p>{p.text}</p>
              <SpecList rows={p.specs} />
            </li>
          ))}
        </ol>
      </section>

      {/* Three ways to light a room */}
      <section className="g-section g-section--cream" id="lighting" aria-labelledby="lighting-title">
        <div className="g-grid g-head">
          <h2 id="lighting-title" className="g-display">{lighting.title}</h2>
          <p className="g-lead">{lighting.lead} <span>{lighting.leadProof}</span></p>
        </div>
        <ol className="g-grid so-cols">
          {lighting.ways.map((w) => (
            <li key={w.n}>
              <div className="so-top"><span>{w.n}</span></div>
              <h3 className="heading">{w.name}</h3>
              <p>{w.text}</p>
              <SpecList rows={w.specs} />
            </li>
          ))}
        </ol>
        <p className="g-mute so-note">{lighting.note}</p>
      </section>

      {/* Why Apple Home only */}
      <section className="g-section" aria-labelledby="why-title">
        <div className="g-grid so-stack">
          <h2 id="why-title" className="g-display">{why.title}</h2>
        </div>
        <div className="g-grid so-why">
          <div>
            <p className="g-lead">{why.lead} <span>{why.leadProof}</span></p>
          </div>
          <ol className="g-stats">
            {why.stats.map((s) => (
              <li key={s.n} className="g-hoverable">
                <div className="g-stats__top"><span>{s.cat}</span><span className="g-num">{s.n}</span></div>
                <div className="g-val"><strong>{s.figure}</strong><span>{s.unit}</span></div>
                <h3 className="heading">{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The route on: a consultation, or the estimator first */}
      <section className="g-section g-section--cream" aria-labelledby="solutions-close">
        <div className="g-grid g-head so-close">
          <h2 id="solutions-close" className="g-display">{close.title}</h2>
          <div>
            <p className="g-lead">{close.lead} <span>{close.leadProof}</span></p>
            <div className="so-actions">
              <Link className="g-btn" to={close.primary.to}><i />{close.primary.label}</Link>
              <Link className="g-link" to={close.secondary.to}>{close.secondary.label}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
