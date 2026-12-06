import { forwardRef, useState } from 'react';
import {
  CURTAINS_MAX, CURTAINS_MIN, ROOMS_MAX, ROOMS_MIN, consultancyLabel, inr,
  type Breakdown, type EstimatedItem, type EstimatorState, type LightingType,
} from './estimate';
import { context, lighting, params, plan as planCopy, sheet, toggles } from './copy';
import PlanDrawing from './PlanDrawing';
import Tick from './Tick';

/* Step 1, the Estimator (design-system/components/Estimator): the plan of the home on the stage, the params
   under it, and the sheet on the right with the itemised, running, indicative installed price. */

type Props = {
  state: EstimatorState;
  setState: (fn: (s: EstimatorState) => EstimatorState) => void;
  pincode: string;
  setPincode: (p: string) => void;
  pinValid: boolean;
  showPinError: boolean;
  onPinBlur: () => void;
  items: EstimatedItem[];
  breakdown: Breakdown;
  onNext: () => void;
};

const LIGHTS: LightingType[] = ['none', 'smart-lights', 'smart-switches', 'smart-relays'];
type ToggleKey = 'security' | 'video' | 'voice' | 'curtainsEnabled' | 'premiumHardware' | 'denRoom';
const COLUMNS: ToggleKey[][] = [['security', 'video', 'voice'], ['curtainsEnabled', 'premiumHardware', 'denRoom']];

export function summary(state: EstimatorState) {
  const on = [
    state.lightingType !== 'none' ? lighting[state.lightingType].label : '',
    state.security ? toggles.security.label.toLowerCase() : '',
    state.video ? toggles.video.label : '',
    state.voice ? toggles.voice.label : '',
    state.curtainsEnabled && state.curtains > 0 ? `${state.curtains} ${state.curtains === 1 ? 'curtain' : 'curtains'}` : '',
    state.premiumHardware ? toggles.premiumHardware.label.toLowerCase() : '',
  ].filter(Boolean);
  if (!on.length) return lighting.none.label;
  const s = on.join(', ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const EstimateStep = forwardRef<HTMLInputElement, Props>(function EstimateStep(
  { state, setState, pincode, setPincode, pinValid, showPinError, onPinBlur, items, breakdown: b, onNext }, pinRef,
) {
  const [tab, setTab] = useState<0 | 1>(0);
  const flip = (k: ToggleKey) => setState((s) => ({ ...s, [k]: !s[k] }));
  const hub = state.lightingType !== 'none' || state.security || state.video;
  const curtainsNa = !state.curtainsEnabled;
  const pinInvalid = showPinError && !pinValid;
  const extra = state.lightingType === 'smart-switches' ? sheet.extraSwitches : state.lightingType === 'smart-relays' ? sheet.extraRelays : '';

  return (
    <div className="g-est g-grid pr-est">
      <div className="g-est__stage">
        <PlanDrawing state={state} />
      </div>
      <div className="g-est__ui">
        <span className="g-mute">{planCopy.scale}</span>
        <div className="pr-key" aria-hidden="true">
          {state.lightingType === 'smart-lights' || state.denRoom ? <span><i className="k-pool" />{planCopy.key.lights}</span> : null}
          {state.security || state.video || state.denRoom ? <span><i className="k-cone" />{planCopy.key.sensors}</span> : null}
          {hub || state.denRoom ? <span><i className="k-num">1</i>{planCopy.key.hub}</span> : null}
          {state.security ? <span><i className="k-num">2</i>{planCopy.key.door}</span> : null}
          {state.video ? <span><i className="k-num">3</i>{planCopy.key.cams}</span> : null}
        </div>
      </div>

      <div className="g-est__params">
        <div className={`g-field pr-pin pr-half${pinInvalid ? ' invalid' : ''}`}>
          <label htmlFor="pr-pin">{params.pincode}</label>
          <input
            ref={pinRef}
            id="pr-pin"
            type="tel"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            value={pincode}
            placeholder={params.pincodePlaceholder}
            onChange={(e) => setPincode(e.target.value)}
            onBlur={onPinBlur}
            aria-invalid={pinInvalid || undefined}
            aria-describedby="pr-pin-m"
          />
          {pinInvalid ? (
            <span className="msg" id="pr-pin-m">{params.pincodeError}</span>
          ) : (
            <span className="help" id="pr-pin-m">
              {pinValid ? `${sheet.consultancy}: ${inr(b.consultancy)}, ${consultancyLabel(pincode)}` : params.pincodeHelp}
            </span>
          )}
        </div>

        <div className="g-param">
          <span>{params.rooms}</span>
          <output htmlFor="pr-rooms">{context.rooms(state.rooms, false)}</output>
          <input
            id="pr-rooms" className="g-range" type="range" min={ROOMS_MIN} max={ROOMS_MAX} step={1} value={state.rooms}
            aria-label={params.roomsAria}
            onChange={(e) => { const rooms = Number(e.target.value); setState((s) => ({ ...s, rooms })); }}
          />
        </div>

        <div className={`g-param pr-param${curtainsNa ? ' na' : ''}`}>
          <span>{params.curtains}</span>
          <output htmlFor="pr-curtains">{curtainsNa ? params.curtainsOff : `${state.curtains} ${state.curtains === 1 ? 'curtain' : 'curtains'}`}</output>
          <input
            id="pr-curtains" className="g-range" type="range" min={CURTAINS_MIN} max={CURTAINS_MAX} step={1} value={state.curtains}
            aria-label={params.curtainsAria} disabled={curtainsNa}
            onChange={(e) => { const curtains = Number(e.target.value); setState((s) => ({ ...s, curtains })); }}
          />
        </div>

        <div className="g-param pr-wide">
          <span id="pr-light-l">{params.lighting}</span>
          <output>{lighting[state.lightingType].label}</output>
          <div className="g-seg" role="group" aria-labelledby="pr-light-l">
            {LIGHTS.map((k) => (
              <button
                key={k} type="button" className={state.lightingType === k ? 'on' : undefined} aria-pressed={state.lightingType === k}
                onClick={() => setState((s) => ({ ...s, lightingType: k }))}
              >
                {lighting[k].seg}
              </button>
            ))}
          </div>
          <p className="pr-desc">{lighting[state.lightingType].desc ?? ' '}</p>
        </div>

        <div className="pr-feat pr-wide">
          <span id="pr-feat-l">{params.features}</span>
          <div className="pr-toggles" role="group" aria-labelledby="pr-feat-l">
            {COLUMNS.map((col, i) => (
              <ul key={i}>
                {col.map((k) => {
                  const t = toggles[k] as { label: string; sub?: string };
                  return (
                    <li key={k}>
                      <button type="button" className={`pr-row${state[k] ? ' on' : ''}`} aria-pressed={state[k]} onClick={() => flip(k)}>
                        <span>{t.label}{t.sub ? <small>{t.sub}</small> : null}</span>
                        <i className="g-toggle" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <aside className="g-est__sheet pr-sheet" aria-label="Your estimate">
        <div className="g-display" aria-hidden="true">{context.rooms(state.rooms, false)}</div>
        <h3 className="heading">
          <span className="pr-sr">{context.rooms(state.rooms, false)}: </span>
          {state.denRoom ? `${summary(state)}, and a den` : summary(state)}
        </h3>
        <div className="g-stabs" role="tablist" aria-label="Estimate view">
          <button type="button" role="tab" id="pr-tab-0" aria-controls="pr-panel" aria-selected={tab === 0} className={tab === 0 ? 'on' : undefined} onClick={() => setTab(0)}>{sheet.devices}</button>
          <button type="button" role="tab" id="pr-tab-1" aria-controls="pr-panel" aria-selected={tab === 1} className={tab === 1 ? 'on' : undefined} onClick={() => setTab(1)}>{sheet.breakdown}</button>
        </div>

        <div id="pr-panel" role="tabpanel" aria-labelledby={`pr-tab-${tab}`}>
          {tab === 0 ? (
            items.length > 0 ? (
              <dl className="g-spec pr-items" tabIndex={0} aria-label={sheet.devices}>
                {items.map((it, i) => (
                  <div key={i}>
                    <dt>{it.item.name}<small>{inr(it.item.sellingRate)} × {it.quantity} {it.item.unit}</small></dt>
                    <dd>{inr(it.totalPrice)}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="pr-empty">{sheet.empty}</p>
            )
          ) : (
            <>
              <dl className="g-spec pr-ledger">
                <div><dt>{sheet.subtotal}</dt><dd>{inr(b.itemsLow)}</dd></div>
                <div><dt>{sheet.gst}</dt><dd>{inr(b.gstLow)} to {inr(b.gstHigh)}</dd></div>
                <div><dt>{sheet.installation}</dt><dd>{inr(b.installationLow)} to {inr(b.installationHigh)}</dd></div>
                <div><dt>{sheet.consultancy}</dt><dd>{pinValid ? inr(b.consultancy) : <span className="g-mute">{sheet.consultancyPending}</span>}</dd></div>
              </dl>
              <p className="pr-fine">{sheet.variance}</p>
            </>
          )}
          {extra && items.length > 0 ? (
            <p className="pr-extra"><b>{sheet.extraTitle}</b>{extra}</p>
          ) : null}
        </div>

        <div className="pr-price" aria-live="polite">
          <span>{sheet.total}</span>
          {pinValid ? (
            <strong>
              <Tick text={inr(b.totalLow)} />
              <span className="to">to</span>
              <Tick text={inr(b.totalHigh)} />
            </strong>
          ) : (
            <strong><span className="pending">{sheet.totalPending}</span></strong>
          )}
        </div>
        <button type="button" className="g-btn g-btn--block" onClick={onNext}><i></i>{sheet.cta}</button>
        <p className="g-est__note">{sheet.note}</p>
      </aside>
    </div>
  );
});

export default EstimateStep;
