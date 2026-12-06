import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { draftTag, sheet, visitStep as copy } from './copy';

/* Step 3, VisitPicker (design-system/components/VisitPicker): a tray of days, the chosen one lifted onto paper,
   and the tall ink button that books the visit with the chosen day under its label. The markup and classes are
   the design system's; the behaviour is written here so the tray shows two weeks on wide screens and one week
   below 980px (the bundle's picker always shows two, which does not fit a phone). */

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKS = 4;

export type Day = { iso: string; label: string; dow: string; num: number; disabled: boolean };

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const dayLabel = (d: Date) => `${LONG[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`;

/* Monday to Saturday, from tomorrow (draft rule for the founder): four weeks, starting the week of the first open day. */
export function visitDays(today: Date): Day[][] {
  const earliest = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  if (earliest.getDay() === 0) earliest.setDate(earliest.getDate() + 1);
  const start = new Date(earliest);
  start.setDate(earliest.getDate() - ((earliest.getDay() + 6) % 7));
  const weeks: Day[][] = [];
  for (let w = 0; w < WEEKS; w++) {
    const week: Day[] = [];
    for (let i = 0; i < 6; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + i);
      week.push({ iso: iso(d), label: dayLabel(d), dow: DOW[d.getDay()], num: d.getDate(), disabled: d < earliest });
    }
    weeks.push(week);
  }
  return weeks;
}

type Props = { day: string; setDay: (iso: string, label: string) => void; onBook: (day: Day) => void; days: Day[][] };

export default function VisitStep({ day, setDay, onBook, days }: Props) {
  const flat = useMemo(() => days.flat(), [days]);
  const open = flat.filter((d) => !d.disabled);
  const picked = flat.find((d) => d.iso === day && !d.disabled) ?? open[0];
  const weeksRef = useRef<HTMLDivElement>(null);
  const [perView, setPerView] = useState(2);
  const [page, setPage] = useState(0);
  const [pos, setPos] = useState({ week: 0, x: 0, w: 0, ready: false });
  const last = Math.max(0, days.length - perView);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 980px)');
    const f = () => setPerView(mq.matches ? 1 : 2);
    f();
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);

  // Keep the chosen day's week in view.
  const wk = days.findIndex((w) => w.some((d) => d.iso === picked?.iso));
  useEffect(() => {
    setPage((p) => (wk < p ? wk : wk > p + perView - 1 ? wk - perView + 1 : Math.min(p, last)));
  }, [wk, perView, last]);

  // Measure: the week width for paging and the chosen day's box for the lift.
  const measure = () => {
    const weeks = weeksRef.current;
    if (!weeks) return;
    const first = weeks.querySelector<HTMLElement>('.g-week');
    const btn = picked ? weeks.querySelector<HTMLElement>(`[data-value="${picked.iso}"]`) : null;
    const a = btn?.getBoundingClientRect(), b = weeks.getBoundingClientRect();
    setPos((s) => ({ week: first ? first.getBoundingClientRect().width + 24 : 0, x: a ? a.left - b.left : 0, w: a ? a.width : 0, ready: s.ready }));
  };
  useLayoutEffect(measure, [picked?.iso, perView, page]);
  const measureRef = useRef(measure);
  measureRef.current = measure;
  useEffect(() => {
    // Transitions start after the first measured frame, so the tray does not slide in on open.
    const r = requestAnimationFrame(() => setPos((s) => ({ ...s, ready: true })));
    const onResize = () => measureRef.current();
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(r); window.removeEventListener('resize', onResize); };
  }, []);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    const i = flat.findIndex((d) => d.iso === picked?.iso);
    if (!step || i < 0) return;
    e.preventDefault();
    for (let j = i + step; j >= 0 && j < flat.length; j += step) {
      if (!flat[j].disabled) {
        setDay(flat[j].iso, flat[j].label);
        requestAnimationFrame(() => weeksRef.current?.querySelector<HTMLElement>(`[data-value="${flat[j].iso}"]`)?.focus());
        break;
      }
    }
  };

  const style = { '--week-x': `${-page * pos.week}px`, '--day-x': `${pos.x}px`, '--day-w': `${pos.w}px` } as CSSProperties;

  return (
    <>
      <section className="g-tray g-dates pr-visit" aria-label={copy.title}>
        <button className="g-pg" type="button" aria-label={copy.earlier} disabled={page <= 0} onClick={() => setPage((p) => Math.max(0, p - 1))}>
          <svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" /></svg>
        </button>
        <div className="g-days">
          <div ref={weeksRef} className={`g-weeks${pos.ready ? ' ready' : ''}`} role="radiogroup" aria-label={copy.title} style={style} onKeyDown={onKey}>
            {days.map((week, w) => (
              <div className="g-week" key={week[0].iso} {...((w < page || w > page + perView - 1 ? { inert: '' } : {}) as Record<string, string>)}>
                {week.map((d) => {
                  const on = d.iso === picked?.iso;
                  return (
                    <button
                      key={d.iso} type="button" className="g-day" role="radio" data-value={d.iso}
                      aria-checked={on} tabIndex={on ? 0 : -1} disabled={d.disabled}
                      aria-label={d.disabled ? `${d.label}, too soon` : d.label}
                      onClick={() => setDay(d.iso, d.label)}
                    >
                      <span className="dow">{d.dow}</span>
                      <span className="num">{d.num}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <button className="g-pg" type="button" aria-label={copy.later} disabled={page >= last} onClick={() => setPage((p) => Math.min(last, p + 1))}>
          <svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5" /></svg>
        </button>
        <button className="g-go" type="button" onClick={() => picked && onBook(picked)}>
          <span>{copy.go}<small>{picked?.label}</small></span>
          <i></i>
        </button>
      </section>
      <p className="pr-fine">{copy.next} {sheet.note}</p>
      <p className="pr-draft"><b>{draftTag}</b>{copy.draftNote}</p>
    </>
  );
}
