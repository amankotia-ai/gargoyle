/* What /pricing hands to /contact when the visitor books a site visit. It travels in react-router's location state
   (never in the URL), under the key PRICING_REQUEST_KEY: navigate('/contact', { state: { [PRICING_REQUEST_KEY]: request } }).
   The contact page collects name and WhatsApp number (the decision flow asks for contact details last) and can attach
   this to its submission. Nothing here is sent anywhere by /pricing itself. */
import type { Breakdown, EstimatorState } from './estimate';

export const PRICING_REQUEST_KEY = 'pricingRequest';

export type PricingRequest = {
  source: 'pricing';
  /* ISO date (YYYY-MM-DD) and its label, e.g. "Thursday 10 December" */
  visitDay: string;
  visitDayLabel: string;
  plan: 'once' | 'phased';
  /* phased plan only: rooms in phase one, its ledger, and what phase two adds (low and high) */
  phase: { roomsInPhaseOne: number; one: Breakdown; laterLow: number; laterHigh: number } | null;
  pincode: string;
  choices: EstimatorState;
  items: { name: string; quantity: number; rate: number; total: number }[];
  /* the whole home: hardware, GST, installation, consultancy, total (low and high) */
  breakdown: Breakdown;
};
