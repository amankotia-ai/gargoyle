/**
 * Consent-gated tracker loader.
 *
 * Trackers load ONLY after the visitor grants the matching category in the
 * cookie banner (see src/components/CookieConsent.tsx). Nothing here runs on
 * its own — it waits for the `gargoyle:consentchange` event.
 *
 * Wire it up once, early (e.g. in src/main.tsx or App.tsx):
 *     import { initConsentGatedTrackers } from './lib/consentTrackers';
 *     initConsentGatedTrackers();
 *
 * Then replace the placeholder IDs below with your real ones.
 */

type ConsentDetail = { analytics: boolean; marketing: boolean };

const loaded = { analytics: false, marketing: false };

// ---- Replace these with your real IDs before launch ----
const GA4_MEASUREMENT_ID = 'G-XXXXXXXXXX';
const META_PIXEL_ID = 'XXXXXXXXXXXXXXX';
const GOOGLE_ADS_ID = 'AW-XXXXXXXXXX';

export function initConsentGatedTrackers(): void {
  if (typeof window === 'undefined') return;

  const apply = (detail: ConsentDetail) => {
    if (detail.analytics && !loaded.analytics) {
      loaded.analytics = true;
      loadAnalytics();
    }
    if (detail.marketing && !loaded.marketing) {
      loaded.marketing = true;
      loadMarketing();
    }
    // Note: if a visitor *revokes* a category mid-session, the cleanest way to
    // honour it is a full reload so already-set cookies are cleared on next load.
    // The banner persists the new choice; reloading re-applies it.
  };

  window.addEventListener('gargoyle:consentchange', (e) => {
    apply((e as CustomEvent<ConsentDetail>).detail);
  });
}

/* ---- Analytics (loads only with `analytics` consent) ---- */
function loadAnalytics(): void {
  // Google Analytics 4 (swap for Plausible/Umami if you prefer cookieless).
  injectScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`);
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...args: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', GA4_MEASUREMENT_ID, { anonymize_ip: true });
}

/* ---- Marketing (loads only with `marketing` consent) ---- */
function loadMarketing(): void {
  // Meta Pixel
  const w = window as unknown as { fbq?: (...args: unknown[]) => void };
  /* eslint-disable */
  (function (f: any, b, e, v) {
    if (f.fbq) return;
    const n: any = (f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */
  injectScript('https://connect.facebook.net/en_US/fbevents.js');
  w.fbq?.('init', META_PIXEL_ID);
  w.fbq?.('track', 'PageView');

  // Google Ads (conversion linker / remarketing)
  injectScript(`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`);
  const g = window as unknown as { dataLayer: unknown[]; gtag: (...args: unknown[]) => void };
  g.dataLayer = g.dataLayer || [];
  g.gtag =
    g.gtag ||
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      g.dataLayer.push(arguments);
    };
  g.gtag('config', GOOGLE_ADS_ID);
}

function injectScript(src: string): void {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}
