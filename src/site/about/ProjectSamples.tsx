import { useEffect, useRef } from 'react';
import { projects } from './content';

/* ProjectCard x3, pictures drawn by stills() from the house kit (client only).
   These are SAMPLE cards: every card says so in its caption and facts line, and the note under the grid
   repeats it, until the founder supplies real installs. */
export default function ProjectSamples() {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = grid.current;
    if (!root) return;
    const ctrl = new AbortController();
    import('../scene/house-scene.js').then(({ stills }) => {
      if (ctrl.signal.aborted) return;
      const canvases = Array.from(root.querySelectorAll<HTMLCanvasElement>('.g-ph canvas'));
      stills(
        canvases.map((canvas) => ({ canvas, model: canvas.dataset.model as 'villa' | 'bungalow' | 'apartment' })),
        ctrl.signal,
      );
    });
    return () => ctrl.abort();
  }, []);

  return (
    <>
      <div className="g-grid ab-cards" ref={grid}>
        {projects.cards.map((c) => (
          <figure className="g-pj" key={c.n} style={{ gridColumn: c.cols }}>
            <div className="g-ph" style={{ aspectRatio: c.ratio }}>
              <canvas role="img" aria-label={`${c.name}, sample project`} data-model={c.model} />
            </div>
            <figcaption>
              <span>{c.n}</span>
              {c.name}
              <span>Sample</span>
            </figcaption>
            <p>
              <b>Sample project</b>, location to come
              <br />
              Devices and systems to come
            </p>
          </figure>
        ))}
      </div>
      <p className="small g-mute ab-note">{projects.note}</p>
    </>
  );
}
