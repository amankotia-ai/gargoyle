/* The booking /pricing hands over when the visitor presses "Book the visit". It arrives in react-router's
   location state under PRICING_REQUEST_KEY (src/site/pricing/request.ts, read only here, never edited).
   Without it, /contact behaves as a plain contact page. */
import { PRICING_REQUEST_KEY, type PricingRequest } from '../pricing/request';
import { handover as copy } from './content';

export function readHandover(state: unknown): PricingRequest | null {
  if (!state || typeof state !== 'object') return null;
  const r = (state as Record<string, unknown>)[PRICING_REQUEST_KEY] as PricingRequest | undefined;
  if (!r || r.source !== 'pricing' || typeof r.visitDay !== 'string' || !r.breakdown) return null;
  return r;
}

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const range = (low: number, high: number) =>
  Math.round(low) === Math.round(high) ? inr(low) : `${inr(low)} to ${inr(high)}`;

export function planLine(r: PricingRequest): string {
  if (r.plan === 'phased' && r.phase) return copy.phasedPlan(r.phase.roomsInPhaseOne);
  return copy.oncePlan;
}

/* Rows for the summary on the page: label and value. */
export function summaryRows(r: PricingRequest): [string, string][] {
  const rows: [string, string][] = [
    [copy.rows.plan, planLine(r)],
    [copy.rows.estimate, range(r.breakdown.totalLow, r.breakdown.totalHigh)],
  ];
  if (r.plan === 'phased' && r.phase) {
    rows.push([copy.rows.phaseOne, range(r.phase.one.totalLow, r.phase.one.totalHigh)]);
    rows.push([copy.rows.later, copy.about(range(r.phase.laterLow, r.phase.laterHigh))]);
  }
  rows.push([copy.rows.rooms, String(r.choices.rooms)]);
  if (r.pincode) rows.push([copy.rows.pincode, r.pincode]);
  return rows;
}

const LIGHTING: Record<string, string> = {
  none: 'no smart lighting',
  'smart-lights': 'smart lights',
  'smart-switches': 'smart switches',
  'smart-relays': 'smart relays',
};

/* Lines added to the enquiry email, so the estimate, plan and day reach Gargoyle with the visitor's details. */
export function enquiryLines(r: PricingRequest): string[] {
  const c = r.choices;
  const picks = [
    `${c.rooms} ${c.rooms === 1 ? 'room' : 'rooms'}`,
    LIGHTING[c.lightingType] ?? c.lightingType,
    c.security && 'security',
    c.video && 'video',
    c.voice && 'voice',
    c.curtainsEnabled && `curtains (${c.curtains})`,
    c.denRoom && 'den room',
    c.premiumHardware && 'premium hardware',
  ].filter(Boolean);
  return [
    'From the estimator on /pricing:',
    ...summaryRows(r).map(([k, v]) => `${k}: ${v}`),
    `Choices: ${picks.join(', ')}`,
  ];
}
