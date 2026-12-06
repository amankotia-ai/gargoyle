import { memo, useEffect, useRef } from 'react';
import { useGargoyle } from '../design/useGargoyle';
import type { VisitDay } from './visitDays';

interface Props {
  weeks: VisitDay[][];
  /* the day to show as chosen when the tray mounts */
  initial: string;
  chosenLabel: string;
  bookLabel: string;
  onChoose: (iso: string, label: string) => void;
  onBook: () => void;
}

/* The design system's VisitPicker (data-g="dates"). The day buttons never re-render after mount: the
   behaviour in gargoyle.ts owns their aria-checked, tabIndex and inert state, and reports picks as g:select. */
export default function VisitPicker({ weeks, initial, chosenLabel, bookLabel, onChoose, onBook }: Props) {
  /* mount() looks for [data-g] inside its root, so the root is a wrapper around the tray */
  const root = useRef<HTMLDivElement>(null);
  const tray = useRef<HTMLElement>(null);
  const choose = useRef(onChoose);
  choose.current = onChoose;

  useGargoyle(root);

  /* The behaviour opens with the chosen week as the second of two in view. A phone shows one week at a time
     (../contact/styles.ts), so a chosen day after the first week would be off screen: page on until it shows.
     Runs once, straight after the behaviour mounts and before its slide transition is switched on. */
  useEffect(() => {
    const el = tray.current;
    const picked = el?.querySelector<HTMLElement>('.g-day[aria-checked="true"]');
    const view = el?.querySelector<HTMLElement>('.g-days');
    const next = el?.querySelector<HTMLButtonElement>('.g-pg[data-dir="1"]');
    if (!picked || !view || !next) return;
    for (let i = 0; i < weeks.length && !next.disabled; i++) {
      if (picked.getBoundingClientRect().left < view.getBoundingClientRect().right - 1) break;
      next.click();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = tray.current;
    if (!el) return;
    const f =(e: Event) => {
      const d = (e as CustomEvent<{ value?: string; button?: HTMLElement }>).detail;
      if (d?.value && d.button?.dataset.label) choose.current(d.value, d.button.dataset.label);
    };
    el.addEventListener('g:select', f);
    return () => el.removeEventListener('g:select', f);
  }, []);

  return (
    <div ref={root}>
      <section className="g-tray g-dates" data-g="dates" aria-label="Visit day" ref={tray}>
        <button className="g-pg" type="button" data-dir="-1" aria-label="Earlier days">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
        </button>
        <Days weeks={weeks} initial={initial} />
        <button className="g-pg" type="button" data-dir="1" aria-label="Later days">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
        </button>
        <button className="g-go" type="button" onClick={onBook}>
          <span>
            {bookLabel}
            <small>{chosenLabel}</small>
          </span>
          <i />
        </button>
      </section>
    </div>
  );
}

const Days = memo(function Days({ weeks, initial }: { weeks: VisitDay[][]; initial: string }) {
  return (
    <div className="g-days">
      <div className="g-weeks" role="radiogroup" aria-label="Visit day">
        {weeks.map((week) => (
          <div className="g-week" key={week[0].iso}>
            {week.map((d) => (
              <button
                key={d.iso}
                type="button"
                className="g-day"
                data-value={d.iso}
                data-label={d.label}
                disabled={d.disabled}
                aria-checked={d.iso === initial ? 'true' : undefined}
                aria-label={d.reason ? `${d.label}, ${d.reason}` : d.label}
              >
                <span className="dow">{d.dow}</span>
                <span className="num">{d.num}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
});
