import { Helmet } from 'react-helmet-async';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEFAULT_STATE, estimate, isValidPincode, phase, type EstimatorState } from '../pricing/estimate';
import { back, head, meta, planStep, steps, visitStep } from '../pricing/copy';
import { pricingCss } from '../pricing/styles';
import { pricingSchema } from '../pricing/schema';
import { PRICING_REQUEST_KEY, type PricingRequest } from '../pricing/request';
import EstimateStep from '../pricing/EstimateStep';
import PlanStep, { type PlanChoice } from '../pricing/PlanStep';
import VisitStep, { visitDays, type Day } from '../pricing/VisitStep';
import Deck from '../pricing/Deck';
import MoneyBreakdown from '../pricing/MoneyBreakdown';

/* /pricing: the estimator and the decision flow (design-system/06-decision-flow).
   1 Estimate (Estimator) -> 2 Choose a plan (PlanChoice) -> 3 Book a visit (VisitPicker) -> /contact, which asks for
   name and WhatsApp number with the estimate, plan and day attached in router state (see ../pricing/request.ts).
   Every price and formula comes from ../pricing/estimate.ts, carried over unchanged from the old page.
   No live 3D above the fold: the only house picture is a still in step 2's context column, loaded when it opens. */
type Step = 0 | 1 | 2;

const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const fromLabel = (isoDay: string) => { const [, m, d] = isoDay.split('-').map(Number); return `${d} ${MON[m - 1]}`; };

export default function Pricing() {
  const navigate = useNavigate();
  const [state, setState] = useState<EstimatorState>(DEFAULT_STATE);
  const [pincode, setPincode] = useState('');
  const [pinTouched, setPinTouched] = useState(false);
  const [step, setStep] = useState<Step>(0);
  const [choice, setChoice] = useState<PlanChoice>('once');
  const [roomsOne, setRoomsOne] = useState(Math.max(1, Math.ceil(DEFAULT_STATE.rooms / 2)));
  const [day, setDay] = useState('');
  const [days, setDays] = useState<Day[][] | null>(null);
  const flowRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const pinRef = useRef<HTMLInputElement>(null);
  const moved = useRef(false);

  const { items, breakdown } = useMemo(() => estimate(state, pincode), [state, pincode]);
  const pinValid = isValidPincode(pincode);
  const k = Math.min(Math.max(roomsOne, 1), Math.max(1, state.rooms - 1));

  const go = (to: Step) => {
    if (to === 1) {
      if (!pinValid) {
        setPinTouched(true);
        pinRef.current?.focus();
        return;
      }
      if (roomsOne < 1 || roomsOne > state.rooms - 1) setRoomsOne(Math.max(1, Math.ceil(state.rooms / 2)));
      if (state.rooms < 2) setChoice('once');
    }
    if (to === 2 && !days) setDays(visitDays(new Date()));
    moved.current = true;
    setStep(to);
  };

  // A new step: bring the flow's top into view and put focus on the step's heading.
  useEffect(() => {
    if (!moved.current) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    flowRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    headRef.current?.focus({ preventScroll: true });
  }, [step]);

  const book = (d: Day) => {
    const p = choice === 'phased' && state.rooms >= 2 ? phase(state, pincode, k) : null;
    const request: PricingRequest = {
      source: 'pricing',
      visitDay: d.iso,
      visitDayLabel: d.label,
      plan: p ? 'phased' : 'once',
      phase: p ? { roomsInPhaseOne: k, one: p.one, laterLow: p.laterLow, laterHigh: p.laterHigh } : null,
      pincode: pincode.trim(),
      choices: state,
      items: items.map((it) => ({ name: it.item.name, quantity: it.quantity, rate: it.item.sellingRate, total: it.totalPrice })),
      breakdown,
    };
    navigate('/contact', { state: { [PRICING_REQUEST_KEY]: request } });
  };

  const firstOpen = days?.flat().find((d) => !d.disabled);

  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <script type="application/ld+json" id="pricing-product-schema">{JSON.stringify(pricingSchema)}</script>
      </Helmet>
      <style dangerouslySetInnerHTML={{ __html: pricingCss }} />

      <section className="pr-top">
        <div className="g-head g-grid">
          <h1 className="g-display">{head.h1}</h1>
          <p className="g-lead">{head.lead} <span>{head.leadMute}</span></p>
        </div>
      </section>

      <section ref={flowRef} className="pr-flow" aria-labelledby="pr-step-h">
        <div className="pr-bar">
          {step > 0 ? (
            <button type="button" className="pr-back" onClick={() => go((step - 1) as Step)}>
              <span className="g-pg" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" /></svg></span>
              {back}
            </button>
          ) : <span />}
          <ol className="g-steps" aria-label="Progress">
            {steps.map((s, i) => (
              <li key={s} aria-current={i === step ? 'step' : undefined}><span className="n">{i + 1}</span><span className="lbl">{s}</span></li>
            ))}
          </ol>
        </div>

        {step === 0 ? (
          <>
            <h2 className="pr-sr pr-step" id="pr-step-h" tabIndex={-1} ref={headRef}>{steps[0]}</h2>
            <EstimateStep
              ref={pinRef}
              state={state}
              setState={setState}
              pincode={pincode}
              setPincode={setPincode}
              pinValid={pinValid}
              showPinError={pinTouched}
              onPinBlur={() => { if (pincode.length > 0) setPinTouched(true); }}
              items={items}
              breakdown={breakdown}
              onNext={() => go(1)}
            />
          </>
        ) : (
          <Deck state={state} pincode={pincode} whole={breakdown}>
            {step === 1 ? (
              <>
                <h2 className="heading pr-step" id="pr-step-h" tabIndex={-1} ref={headRef}>{planStep.title}</h2>
                <PlanStep state={state} pincode={pincode} choice={choice} setChoice={setChoice} roomsOne={k} setRoomsOne={setRoomsOne} />
                <div className="pr-after">
                  <button type="button" className="g-btn" onClick={() => go(2)}><i></i>{planStep.cta}</button>
                </div>
              </>
            ) : (
              <>
                <h2 className="heading pr-step" id="pr-step-h" tabIndex={-1} ref={headRef}>{visitStep.title}</h2>
                <p className="pr-line">{firstOpen ? visitStep.line(fromLabel(firstOpen.iso)) : null}</p>
                {days ? <VisitStep day={day} setDay={(iso) => setDay(iso)} onBook={book} days={days} /> : null}
              </>
            )}
          </Deck>
        )}
      </section>

      <MoneyBreakdown state={state} b={breakdown} />
    </>
  );
}
