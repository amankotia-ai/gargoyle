import { useRef, type KeyboardEvent, type MouseEvent } from 'react';
import { useGargoyle } from '../design';
import { consultancyLabel, estimate, inr, inrRange, phase, type EstimatorState } from './estimate';
import { context, draftTag, planStep as copy, sheet } from './copy';
import Tick from './Tick';

/* Step 2, PlanChoice (design-system/components/PlanChoice): everything at once, or two phases set with the ruler.
   Every figure is the old page's ledger: hardware, GST at 18%, installation at 20%, consultancy by pincode, low to
   high. Phase one is the same home priced with fewer rooms; phase two is the rest of the whole home. The ruler is
   drawn by the design system's ruler behaviour (useGargoyle); choosing a card is handled here. */

export type PlanChoice = 'once' | 'phased';

type Props = {
  state: EstimatorState;
  pincode: string;
  choice: PlanChoice;
  setChoice: (c: PlanChoice) => void;
  roomsOne: number;
  setRoomsOne: (n: number) => void;
};

const digits = (n: number) => Math.round(n).toLocaleString('en-IN');

export default function PlanStep({ state, pincode, choice, setChoice, roomsOne, setRoomsOne }: Props) {
  const tray = useRef<HTMLElement>(null);
  const cards = useRef<Array<HTMLElement | null>>([]);
  useGargoyle(tray);

  const N = state.rooms;
  const canPhase = N >= 2;
  const whole = estimate(state, pincode).breakdown;
  const k = Math.min(Math.max(roomsOne, 1), Math.max(1, N - 1));
  const p = canPhase ? phase(state, pincode, k) : null;
  const chosen = canPhase ? choice : 'once';
  const tier = `${copy.consultancy}, ${consultancyLabel(pincode)}`;
  const rooms = context.rooms(N, state.denRoom);

  const pick = (c: PlanChoice, focus?: boolean) => {
    if (c === 'phased' && !canPhase) return;
    setChoice(c);
    if (focus) cards.current[c === 'once' ? 0 : 1]?.focus();
  };
  const onKey = (c: PlanChoice) => (e: KeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(c); }
    else if (/^Arrow(Right|Down|Left|Up)$/.test(e.key)) { e.preventDefault(); pick(c === 'once' ? 'phased' : 'once', true); }
  };
  const card = (c: PlanChoice) => ({
    role: 'radio' as const,
    'aria-checked': chosen === c,
    tabIndex: chosen === c ? 0 : -1,
    onClick: (e: MouseEvent) => { if (!(e.target as Element).closest('.g-tipwrap')) pick(c); },
    onKeyDown: onKey(c),
  });

  return (
    <>
      <section ref={tray} className="g-tray g-offers" role="radiogroup" aria-label={copy.title} data-selected={chosen === 'once' ? 0 : 1}>
        <article className="g-offer" data-value="once" ref={(el) => { cards.current[0] = el; }} {...card('once')}>
          <header className="g-offer__head">
            <div><h3>{copy.once.name}</h3><p>{copy.once.line}</p></div>
            <span className="g-radio"><svg viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.6 9.6 3.6" /></svg></span>
          </header>
          <div className="sum">
            <span className="g-amount"><span className="cur">₹</span>{digits(whole.itemsLow)}</span>
            <p className="cap">{copy.capOnce(rooms)}</p>
          </div>
          <div className="g-ruler fixed" aria-hidden="true"><svg /></div>
          <div className="g-scale"><span>{copy.nothingLater}</span></div>
          <dl className="g-ledger">
            <div><dt>{copy.gst}<span className="g-rate">18%</span></dt><dd>{inrRange(whole.gstLow, whole.gstHigh)}</dd></div>
            <div><dt>{copy.installation}<span className="g-rate">20%</span></dt><dd>{inrRange(whole.installationLow, whole.installationHigh)}</dd></div>
            <div><dt>{tier}</dt><dd>{inr(whole.consultancy)}</dd></div>
            <div className="net"><dt>{copy.totalOnce}</dt><dd>{inrRange(whole.totalLow, whole.totalHigh)}</dd></div>
          </dl>
          <div className="g-later">
            <div className="g-later__row"><span>{copy.later}</span><span className="amt">₹0</span></div>
            <p><b>{inrRange(whole.totalLow, whole.totalHigh)}</b> {copy.inAllToday}</p>
          </div>
        </article>

        <article
          className="g-offer" data-value="phased" ref={(el) => { cards.current[1] = el; }}
          {...card('phased')} aria-disabled={!canPhase || undefined} tabIndex={canPhase ? (chosen === 'phased' ? 0 : -1) : -1}
        >
          <header className="g-offer__head">
            <div><h3>{copy.phased.name}</h3><p>{copy.phased.line}</p></div>
            <span className="g-radio"><svg viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.6 9.6 3.6" /></svg></span>
          </header>
          {p ? (
            <>
              <div className="sum">
                <output className="g-amount" htmlFor="pr-phase"><span className="cur">₹</span><Tick text={digits(p.one.itemsLow)} /></output>
                <p className="cap">{copy.capPhase(k, N, state.denRoom)}</p>
              </div>
              <div className="g-ruler">
                <svg />
                <input
                  id="pr-phase" type="range" min={1} max={N - 1} step={1} value={k}
                  aria-label={copy.rulerAria}
                  aria-valuetext={copy.rulerText(k, inrRange(p.laterLow, p.laterHigh))}
                  onChange={(e) => { setRoomsOne(Number(e.target.value)); pick('phased'); }}
                />
              </div>
              <div className="g-scale"><span>{copy.roomsN(1)}</span><span>{copy.roomsN(N - 1)}</span></div>
              <dl className="g-ledger">
                <div><dt>{copy.gst}<span className="g-rate">18%</span></dt><dd><Tick text={inrRange(p.one.gstLow, p.one.gstHigh)} /></dd></div>
                <div><dt>{copy.installation}<span className="g-rate">20%</span></dt><dd><Tick text={inrRange(p.one.installationLow, p.one.installationHigh)} /></dd></div>
                <div><dt>{tier}</dt><dd>{inr(p.one.consultancy)}</dd></div>
                <div className="net"><dt>{copy.totalPhase}</dt><dd><Tick text={inrRange(p.one.totalLow, p.one.totalHigh)} /></dd></div>
              </dl>
              <div className="g-later up">
                <div className="g-later__row">
                  <span>
                    {copy.phaseTwo}
                    <span className="g-tipwrap">
                      <button className="g-info" type="button" aria-label={copy.phaseTwoTipLabel} aria-describedby="pr-p2tip">i</button>
                      <span className="g-tip" id="pr-p2tip" role="tooltip">{copy.phaseTwoTip}</span>
                    </span>
                  </span>
                  <output className="amt"><Tick text={`+${inrRange(p.laterLow, p.laterHigh)}`} /></output>
                </div>
                <p>{copy.about} <b>{inrRange(whole.totalLow, whole.totalHigh)}</b> {copy.inAllLater}</p>
              </div>
            </>
          ) : (
            <p className="pr-na">{copy.needsTwo}</p>
          )}
        </article>
      </section>
      <p className="pr-fine">{sheet.variance} {sheet.note}</p>
      <p className="pr-draft"><b>{draftTag}</b>{copy.draftNote}</p>
    </>
  );
}
