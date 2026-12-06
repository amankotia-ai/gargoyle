/* Layout rules for /pricing only. Rendered as an inline <style> so the prerendered HTML is styled before the
   page chunk loads. Components keep their design-system classes; these rules place them and adapt a few to
   ranges (the old page's low and high figures), which the component previews show as single numbers. */
export const pricingCss = `
.pr-top { padding: var(--space-144) var(--margin) var(--space-96); }
.pr-top .g-head { margin-bottom: 0; }

/* The flow: estimate, plan, visit, on the raised cream ground */
.pr-flow { background: var(--cream); padding: 0 var(--margin) var(--section); scroll-margin-top: var(--space-72); }
.pr-bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; height: 68px; margin-bottom: var(--space-48); border-bottom: 1px solid var(--line); }
.pr-back { justify-self: start; display: inline-flex; align-items: center; gap: 10px; font-weight: 500; }
.pr-back .g-pg { pointer-events: none; }
.pr-back:hover .g-pg { background: var(--paper); color: var(--ink); }
.pr-bar .g-steps { grid-column: 2; }
.pr-step:focus, .pr-step:focus-visible { outline: none; box-shadow: none; }

/* Step 1: the Estimator */
.pr-est .g-est__stage { height: auto; aspect-ratio: 800 / 460; background: var(--stone); }
.pr-est .g-est__ui { height: auto; min-height: 56px; flex-wrap: wrap; gap: 8px var(--space-20); padding: 10px 0; }
.pr-key { display: flex; flex-wrap: wrap; align-items: center; gap: 6px var(--space-20); color: var(--slate); }
.pr-key > span { display: inline-flex; align-items: center; gap: 8px; }
.pr-key i { flex: none; display: inline-block; }
.pr-key .k-pool { width: 12px; height: 12px; border-radius: var(--radius-round); background: var(--lamp); opacity: .55; }
.pr-key .k-cone { width: 14px; height: 10px; background: var(--mist-tint); box-shadow: inset 0 0 0 1px var(--mist); }
.pr-key .k-num { width: 20px; height: 20px; border-radius: var(--radius-round); background: var(--ink); color: var(--on-ink); font-size: 12px; font-style: normal; font-weight: 500; display: inline-grid; place-items: center; }
.pr-est .g-est__params { row-gap: var(--space-28); padding-top: var(--space-20); }
.pr-est .g-est__params > .pr-wide { grid-column: span 4; }
.pr-est .g-est__params > .pr-half { grid-column: span 2; }
.pr-est .g-param { min-height: 0; }
.pr-param.na output { color: var(--slate); font-weight: 400; }
.pr-param.na input { opacity: .3; pointer-events: none; }
.pr-desc { margin-top: 12px; color: var(--slate); max-width: 60ch; min-height: 3em; }
.pr-pin .msg, .pr-pin .help { font-size: 13px; line-height: 1.4; }
.pr-pin .help { color: var(--slate); }
.pr-feat > span { display: block; color: var(--slate); margin-bottom: 10px; }
.pr-toggles { display: grid; grid-template-columns: 1fr 1fr; column-gap: var(--gutter); }
.pr-toggles ul { border-bottom: 1px solid var(--line); }
.pr-row { display: flex; justify-content: space-between; align-items: center; gap: var(--space-16); width: 100%; min-height: var(--row); padding: 8px 0; border-top: 1px solid var(--line); }
.pr-toggles ul > li:first-child > .pr-row { border-top-color: var(--ink); }
.pr-row small { display: block; font-size: 13px; line-height: 1.4; color: var(--slate); }

/* The sheet: stays in view while the params change */
.pr-est .g-est__sheet { position: sticky; top: calc(var(--space-72) + var(--space-24)); align-self: start; }
.pr-sheet .g-display { white-space: nowrap; }
.pr-sheet .pr-sum { color: var(--slate); }
.pr-items { max-height: min(360px, 40vh); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.pr-items dt { white-space: normal; color: var(--ink); }
.pr-items dt small { display: block; font-size: 13px; line-height: 1.4; color: var(--slate); margin-top: 2px; }
.pr-items dd { white-space: nowrap; }
.pr-empty { color: var(--slate); padding: 14px 0; border-top: 1px solid var(--line); }
.pr-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.pr-ledger dd { white-space: nowrap; }
.pr-fine { margin: 12px 0 0; font-size: 13px; line-height: 1.4; color: var(--slate); }
.pr-extra { margin-top: var(--space-16); padding-top: 12px; border-top: 1px solid var(--line); font-size: 13px; line-height: 1.4; color: var(--slate); }
.pr-extra b { display: block; font-weight: 500; color: var(--ink); margin-bottom: 2px; }
.pr-price { border-top: 1px solid var(--ink); margin-top: var(--space-16); padding: var(--space-16) 0 22px; }
.pr-price > span { color: var(--slate); display: block; margin-bottom: 6px; }
.pr-price strong { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 10px; font-size: clamp(26px, 2.5vw, 32px); line-height: 1.15; font-weight: 500; letter-spacing: -.03em; }
.pr-price strong .to { font-size: 15px; letter-spacing: 0; font-weight: 400; color: var(--slate); }
.pr-price .pending { font-size: 15px; letter-spacing: 0; font-weight: 400; color: var(--slate); }

/* Steps 2 and 3: context on the left, the tray on the right (06-decision-flow) */
.pr-deck { display: grid; grid-template-columns: 320px minmax(0, 1fr); column-gap: 56px; align-items: start; }
.pr-ctx { position: sticky; top: calc(var(--space-72) + var(--space-24)); }
.pr-still { position: relative; aspect-ratio: 4 / 5; background: var(--cream); overflow: hidden; }
.pr-still canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity var(--dur-scene); }
.pr-still canvas.ready { opacity: 1; }
.pr-ctx h3 { margin-top: var(--space-20); }
.pr-ctx p { color: var(--slate); margin-top: 6px; }
.pr-ctx .g-spec { margin-top: var(--space-16); }
.pr-ctx .g-spec > div { flex-wrap: wrap; }
.pr-ctx .g-spec dd { margin-left: auto; }
.pr-main > h2 { margin-bottom: var(--space-24); }
.pr-main > h2 + .pr-line { margin-top: calc(-1 * var(--space-16)); }
.pr-main > .pr-line { color: var(--slate); margin-bottom: var(--space-24); max-width: 52ch; }
.pr-after { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: var(--space-16) var(--space-28); margin-top: var(--space-24); }
.pr-after p { color: var(--slate); max-width: 60ch; }
.pr-draft { display: flex; gap: 10px; align-items: baseline; margin-top: var(--space-16); font-size: 13px; line-height: 1.4; color: var(--slate); }
.pr-draft b { flex: none; padding: 1px 8px; border-radius: var(--radius-pill); box-shadow: inset 0 0 0 1px var(--mist); color: var(--mist); font-weight: 500; }

/* PlanChoice with ranges: rows may wrap, figures stay on one line */
/* Tailwind's .fixed utility (still loaded for the old pages) would make the design system's .g-ruler.fixed position: fixed */
.pr-flow .g-ruler.fixed { position: relative; }
.pr-flow .g-offer .g-amount { font-size: clamp(44px, 4.6vw, 68px); }
.pr-flow .g-ledger dd { text-align: right; white-space: nowrap; }
.pr-flow .g-ledger .net { height: auto; min-height: 64px; flex-wrap: wrap; column-gap: 12px; padding: 12px 0; }
.pr-flow .g-ledger .net dd { margin-left: auto; }
.pr-flow .g-later__row { flex-wrap: wrap; column-gap: 12px; }
.pr-flow .g-later .amt { margin-left: auto; white-space: nowrap; }
.g-offer[aria-disabled="true"] { cursor: default; }
.g-offer[aria-disabled="true"] > :not(.g-offer__head) { opacity: .4; }
.pr-na { margin-top: var(--space-36); color: var(--slate); max-width: 34ch; }

/* VisitPicker: two weeks in view, one below 980px */
.pr-visit .g-go small { white-space: nowrap; }

/* Where the money goes (Breakdown) */
.pr-money { padding: var(--section) var(--margin); }
.pr-mhead { align-items: end; margin-bottom: var(--space-40); }
.pr-mhead > .g-amount { grid-column: 1 / 5; }
.pr-mhead > .g-lead { grid-column: 5 / 11; }
.pr-money .g-metrics { margin-top: var(--space-40); }
.pr-tiers { margin-top: var(--space-96); align-items: start; }
.pr-tiers > div:first-child { grid-column: 1 / 5; }
.pr-tiers > div:first-child p { color: var(--slate); margin-top: 8px; max-width: 34ch; }
.pr-tiers > .g-spec { grid-column: 5 / 13; }

@media (max-width: 980px) {
  .pr-top { padding-top: calc(var(--space-72) + var(--space-48)); padding-bottom: var(--space-48); }
  .pr-bar { grid-template-columns: auto 1fr; column-gap: var(--space-16); }
  .pr-bar .g-steps { justify-self: end; gap: 8px; }
  .pr-bar .g-steps li + li::before { width: 14px; margin-right: 0; }
  .pr-bar .g-steps li:not([aria-current]) .lbl { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .pr-est .g-est__params > .pr-wide, .pr-est .g-est__params > .pr-half { grid-column: span 2; }
  .pr-toggles { grid-template-columns: 1fr; }
  .pr-toggles ul:first-child { border-bottom: 0; }
  .pr-toggles ul:last-child > li:first-child > button { border-top-color: var(--line); }
  .pr-est .g-est__sheet { position: static; }
  .pr-items { max-height: 320px; overscroll-behavior: auto; }
  .pr-deck { grid-template-columns: minmax(0, 1fr); row-gap: var(--space-40); }
  .pr-ctx { position: static; display: grid; grid-template-columns: minmax(0, 1fr); }
  .pr-still { aspect-ratio: 16 / 10; }
  .g-offer { padding: 24px 20px 8px; }
  .pr-flow .g-later { margin-inline: -8px; padding-inline: 16px; }
  .pr-visit .g-week { flex-basis: 100%; }
  .pr-mhead > .g-amount, .pr-mhead > .g-lead, .pr-tiers > div:first-child, .pr-tiers > .g-spec { grid-column: 1 / 13; }
  .pr-mhead > .g-lead, .pr-tiers > .g-spec { margin-top: var(--space-16); }
  .pr-tiers { margin-top: var(--space-72); }
  /* the legend's columns follow the shares (15% and 13%), too narrow for their labels on a phone */
  .pr-money .g-slats__legend { display: flex; flex-wrap: wrap; gap: 4px 16px; }
}
`;
