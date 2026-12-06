import { useRef, type CSSProperties } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useGargoyle } from '../design/useGargoyle';
import { meta, head, coverage, quote, areas, close } from '../services/content';
import ServiceStages from '../services/ServiceStages';
import CoverageFigure from '../services/CoverageFigure';
import SpecList from '../services/SpecList';
import { servicesCss } from '../services/styles';

/* /services: how a Gargoyle project runs, from the site visit to support for life.
   Sections alternate stone and cream on a hard step. Ends on the estimator (/pricing). */
export default function Services() {
  const root = useRef<HTMLDivElement>(null);
  useGargoyle(root);

  return (
    <div ref={root}>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
      </Helmet>
      <style dangerouslySetInnerHTML={{ __html: servicesCss }} />

      {/* How a project runs: page heading, then the four stages as tabs */}
      <section className="g-section" aria-labelledby="services-title">
        <div className="g-grid g-head sv-head">
          <h1 id="services-title" className="g-display">{head.title}</h1>
          <p className="g-lead">{head.lead} <span>{head.leadProof}</span></p>
        </div>
        <ServiceStages />
      </section>

      {/* What a design shows */}
      <section className="g-section g-section--cream" aria-labelledby="coverage-title">
        <div className="g-grid g-head">
          <h2 id="coverage-title" className="g-display">{coverage.title}</h2>
          <p className="g-lead">{coverage.lead} <span>{coverage.leadProof}</span></p>
        </div>
        <CoverageFigure />
      </section>

      {/* What a quote is made of */}
      <section className="g-section" aria-labelledby="quote-title">
        <div className="g-grid sv-stack">
          <h2 id="quote-title" className="g-display">{quote.title}</h2>
        </div>
        <div className="g-grid sv-pair">
          <div><div className="g-amount">{quote.share}</div></div>
          <p className="g-lead">{quote.lead} <span>{quote.leadProof}</span></p>
        </div>
        <figure className="g-share sv-share" style={{ '--a': '72%', '--b': '87%' } as CSSProperties}>
          <div className="g-slats" role="img" aria-label={quote.label} />
          <figcaption className="g-slats__legend">
            {quote.legend.map((l) => <span key={l}>{l}</span>)}
          </figcaption>
        </figure>
        <dl className="g-metrics" style={{ marginTop: 'var(--space-40)' }}>
          {quote.metrics.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <p className="g-mute sv-note">{quote.note}</p>
      </section>

      {/* Where we work, and what the consultancy costs there */}
      <section className="g-section g-section--cream" aria-labelledby="areas-title">
        <div className="g-grid g-head">
          <h2 id="areas-title" className="g-display">{areas.title}</h2>
          <p className="g-lead">{areas.lead} <span>{areas.leadProof}</span></p>
        </div>
        <ol className="g-grid sv-areas">
          {areas.list.map((a) => (
            <li key={a.n}>
              <span className="n">{a.n}</span>
              <h3 className="heading">{a.name}</h3>
              <p>{a.text}</p>
              <SpecList rows={a.specs} />
            </li>
          ))}
        </ol>
      </section>

      {/* The route on: the estimator, or straight to a consultation */}
      <section className="g-section" aria-labelledby="services-close">
        <div className="g-grid g-head sv-close">
          <h2 id="services-close" className="g-display">{close.title}</h2>
          <div>
            <p className="g-lead">{close.lead} <span>{close.leadProof}</span></p>
            <div className="sv-actions">
              <Link className="g-btn" to={close.primary.to}><i />{close.primary.label}</Link>
              <Link className="g-link" to={close.secondary.to}>{close.secondary.label}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
