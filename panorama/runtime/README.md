# Panorama Runtime

A **zero-dependency** personalization runtime you bake straight into your repo. No SaaS, no script from a vendor CDN, no external calls — it reads a rules file you commit and runs entirely client-side. The Conversion agent authors the rules; this engine executes them.

## Why it's built this way

- **No external dependency.** Plain TypeScript + DOM/Web Animations APIs. Drop `runtime/src` into your project; your bundler (Vite, Next, etc.) compiles it with everything else.
- **Rules are data you own.** A `panorama.rules.json` committed to your repo. The Conversion agent ships changes to it as PRs you approve — same propose-and-approve model as the rest of Panorama.
- **Measurement built in.** Every rule can carry a `holdout` (a deterministic control group) and a `metric`. The engine emits events you forward to analytics, which feed `log_outcome` and the outcome graph.

## Quick start

```ts
import { initPanorama } from "./panorama/runtime/src";
import rules from "./panorama.rules.json";

initPanorama(rules, {
  isLoggedIn: () => Boolean(session.user),     // authoritative auth from your app
  hasConsent: () => consent.analytics === true, // gates consentRequired rules
  initialContext: { geo: edgeGeo },             // optional: geo from edge headers (no client lookup)
  antiFlicker: true,                            // hide page until first eval to avoid FOUC
  onEvent: (e) => analytics.track("panorama", e) // forward to log_outcome
});
```

For a single-page app, tell the engine about navigation and funnel progress:

```ts
const engine = initPanorama(rules, opts);
router.afterEach((to) => engine.recordPath(to.path));
checkout.on("step", (s) => engine.recordFunnelStep(s));
```

## Where rules live

`panorama.rules.json` at your repo root (see `panorama.rules.example.json`). Validate against `schema.json`. Each rule is `{ audience (trigger tree), actions, priority, holdout, frequencyCap, metric, consentRequired, status }`.

## What it supports

**Triggers** — page-view count (session/day/week/month/all, per-path), time-on-page, inactivity, session duration, scroll depth, element-visible, exit-intent, engagement score, journey (sequential/any), funnel step, UTM (source/medium/campaign/term/content), referrer, geo (country/region/city/timezone/isp/org/ipType), device (type/browser/os/viewport/mobile), session (logged-in/new/returning/expired/auth state), current path — composed with `all` / `any` / `not` and operators (`equals`, `contains`, `startsWith`, `in`, `matches`, `gt/gte/lt/lte`, `exists`, …).

**Actions** — text replace, show/hide with fade/slide/zoom/bounce, CSS style, add/remove class, redirect, button modify, overlay (popup/banner/sidebar/tooltip/fullscreen/corner × 9 positions × 5 animations, auto-close, dismissible), inject form field, personalize block.

## Outcome & measurement

`onEvent` emits `rule_matched`, `rule_applied`, `rule_held_out`, `rule_skipped`, `action_error`, `interaction`. Forward them to your analytics. Because `holdout` deterministically keeps a fraction of matched visitors as an untouched control (and emits `rule_held_out`), you can measure lift cleanly — exactly what the `outcome-auditor` needs before a result enters the outcome graph.

## Privacy & safety

- **Consent gate.** Rules with `consentRequired: true` do not fire until `hasConsent()` returns true. Use it for any geo/IP/identity-based targeting.
- **No dark patterns.** Overlays are dismissible by default; the Conversion agent's rule rubric rejects fake-urgency and manipulative patterns before a rule is ever written.
- **No external calls.** The engine never phones home. Geo comes from context you inject (e.g. edge headers), not a third-party lookup.

## Options

| Option | Purpose |
|---|---|
| `initialContext` | Inject server/edge-known context (geo, auth). |
| `isLoggedIn()` | Authoritative login state from the host app. |
| `hasConsent()` | Consent signal; gates `consentRequired` rules. |
| `onEvent(e)` | Outcome instrumentation sink (forward to analytics / `log_outcome`). |
| `antiFlicker` | Hide `<html>` until first evaluation (default false). |
| `autoStart` | Start on init (default true). |

## Tests

```bash
bash runtime/test/run.sh   # compiles src and runs the pure-logic suite
```

## Status

Core triggers and actions are fully implemented and tested. `personalize` with `source: "history" | "recommendation"` renders provided/fallback HTML today; wiring it to a real recommendation/purchase-history source is the next step. SPA route/funnel tracking is push-based via `recordPath` / `recordFunnelStep`.
