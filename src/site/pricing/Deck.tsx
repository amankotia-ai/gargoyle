import type { ReactNode } from 'react';
import { inrRange, type Breakdown, type EstimatorState } from './estimate';
import { context, sheet } from './copy';
import { summary } from './EstimateStep';
import HouseStill from './HouseStill';

/* The decision-flow layout (design-system/06-decision-flow): 320px of context on the left (the house as a still
   from the house kit, the room count, a one-line summary of the estimate), the step's tray on the right. */
export default function Deck({ state, pincode, whole, children }: { state: EstimatorState; pincode: string; whole: Breakdown; children: ReactNode }) {
  const on = {
    lights: state.lightingType !== 'none' ? 1 : 0,
    shades: state.curtainsEnabled && state.curtains > 0 ? 1 : 0,
    door: state.security ? 1 : 0,
    cams: state.video ? 1 : 0,
  };
  return (
    <div className="pr-deck">
      <aside className="pr-ctx" aria-label="Your estimate">
        <HouseStill on={on} label={context.stillAlt} />
        <h3 className="heading">{context.rooms(state.rooms, state.denRoom)}</h3>
        <p>{summary(state)}. {context.pincode(pincode.trim())}.</p>
        <dl className="g-spec g-spec--first-strong">
          <div><dt>{sheet.total}</dt><dd>{inrRange(whole.totalLow, whole.totalHigh)}</dd></div>
        </dl>
      </aside>
      <div className="pr-main">{children}</div>
    </div>
  );
}
