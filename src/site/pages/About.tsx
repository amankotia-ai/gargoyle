import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { area, head, meta, process, projects, proof, story } from '../about/content';
import { aboutCss } from '../about/styles';
import ProjectSamples from '../about/ProjectSamples';

/* About: who Gargoyle is, where it works, how it works and what stays after the install.
   Composed from SectionHead, StatGrid, Timeline, Steps and ProjectCard. All copy lives in ../about/content.ts. */
export default function About() {
  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
      </Helmet>
      <style dangerouslySetInnerHTML={{ __html: aboutCss }} />

      {/* Page head: SectionHead with the page's h1 */}
      <section className="ab-s ab-top">
        <div className="g-head g-grid">
          <h1 className="g-display">{head.h1}</h1>
          <p className="g-lead">
            {head.lead} <span>{head.leadMute}</span>
          </p>
        </div>
      </section>

      {/* Story: why Apple Home only */}
      <section className="ab-s" aria-labelledby="ab-story">
        <div className="g-head g-grid">
          <h2 className="g-display" id="ab-story">{story.h2}</h2>
          <p className="g-lead">
            {story.lead} <span>{story.leadMute}</span>
          </p>
        </div>
        <ul className="g-grid ab-points">
          {story.points.map((p) => (
            <li key={p.title}>
              <h3 className="heading">{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Where we work: the one raised (cream) section */}
      <section className="ab-s ab-s--cream" aria-labelledby="ab-area">
        <div className="g-head g-grid">
          <h2 className="g-display" id="ab-area">{area.h2}</h2>
          <p className="g-lead">
            {area.lead} <span>{area.leadMute}</span>
          </p>
        </div>
        <ol className="ab-area">
          {area.rows.map((r) => (
            <li className="g-grid" key={r.k}>
              <span className="k">{r.k}</span>
              <h3 className="heading">{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Proof: StatGrid beside its sentence (stacked SectionHead) */}
      <section className="ab-s" aria-labelledby="ab-proof">
        <h2 className="g-display" id="ab-proof" style={{ marginBottom: 'var(--space-96)' }}>
          {proof.h2}
        </h2>
        <div className="g-grid ab-proof">
          <p className="g-lead">
            {proof.lead} <span>{proof.leadMute}</span>
          </p>
          <ol className="g-stats">
            {proof.stats.map((s, i) => (
              <li className="g-hoverable" key={s.cat}>
                <div className="g-stats__top">
                  <span>{s.cat}</span>
                  <span className="g-num">{i + 1}</span>
                </div>
                <div className="g-val">
                  <strong>{s.fig}</strong>
                  <span>{s.unit}</span>
                </div>
                <h3 className="heading">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How it works: Timeline, then where to start on this site (Steps) */}
      <section className="ab-s" aria-label="How it works">
        <div className="g-timeline">
          <h3 className="heading">
            {process.heading[0]}
            <br />
            {process.heading[1]}
          </h3>
          <ol className="g-rail" aria-label="From first visit to lived-in house">
            {process.steps.map((s) => (
              <li key={s.name}>
                <i className="dot" />
                <b>{s.name}</b>
                <span>{s.line}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="g-grid ab-start">
          <h3 className="heading">{process.startHeading}</h3>
          <div>
            <p>{process.startLine}</p>
            <ol className="g-steps" aria-label="Steps to a site visit">
              {process.flow.map((name, i) => (
                <li key={name} aria-current={i === 0 ? 'step' : undefined}>
                  <span className="n">{i + 1}</span>
                  {name}
                </li>
              ))}
            </ol>
            <div className="ab-go">
              <Link className="g-btn" to="/pricing">
                <i />
                Estimate your home
              </Link>
              <Link className="g-link" to="/contact">
                Or book a site visit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Projects: mirrored SectionHead and three SAMPLE ProjectCards */}
      <section className="ab-s ab-s--last" aria-labelledby="ab-projects">
        <div className="g-head g-grid ab-mirror">
          <p className="g-lead">
            {projects.lead} <span>{projects.leadMute}</span>
          </p>
          <h2 className="g-display" id="ab-projects">{projects.h2}</h2>
        </div>
        <ProjectSamples />
      </section>
    </>
  );
}
