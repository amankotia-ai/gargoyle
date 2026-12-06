import { useRef, useState, type KeyboardEvent } from 'react';
import { stages } from './content';
import SpecList from './SpecList';

/* The four stages of a Gargoyle project as category tabs (Tabs, g-ptabs): the chosen tab turns ink with a
   lamp dot, and its panel shows what happens and what you get. Every panel is in the server-rendered HTML;
   the others carry `hidden`, so crawlers and readers without JavaScript still get all four.
   React owns the selection here (not data-g="select"), because the tabs swap panels. */
export default function ServiceStages() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = stages.length - 1;
    const next =
      e.key === 'ArrowRight' ? (active === last ? 0 : active + 1)
      : e.key === 'ArrowLeft' ? (active === 0 ? last : active - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="sv-stages">
      <div className="g-ptabs" role="tablist" aria-label="How a project runs" onKeyDown={onKey}>
        {stages.map((s, i) => (
          <button
            key={s.id}
            ref={(b) => { tabs.current[i] = b; }}
            id={`stage-tab-${s.id}`}
            role="tab"
            type="button"
            className={i === active ? 'on' : undefined}
            aria-selected={i === active}
            aria-controls={`stage-${s.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            <span>{s.n}</span>
            <b>{s.name}</b>
          </button>
        ))}
      </div>
      {stages.map((s, i) => (
        <div
          key={s.id}
          id={`stage-${s.id}`}
          role="tabpanel"
          aria-labelledby={`stage-tab-${s.id}`}
          className="sv-panel g-grid"
          hidden={i !== active}
        >
          <p className="prose">{s.text}</p>
          <SpecList rows={s.specs} strong />
        </div>
      ))}
    </div>
  );
}
