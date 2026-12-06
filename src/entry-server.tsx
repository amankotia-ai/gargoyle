/**
 * Server-side rendering entry point, used by scripts/prerender.js during the build.
 *
 * Same routes and shell as the client (src/site/shell/SiteRoutes.tsx), but every page is imported eagerly so
 * renderToString gets full page content rather than Suspense fallbacks. A route renders its new page from
 * src/site/pages when one exists, otherwise the old one from src/pages. Only pre-rendered pages are imported
 * (the account and design-system pages stay client only).
 */
import type { ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter, matchPath } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import SiteRoutes, { type PageTable } from './site/shell/SiteRoutes';
import { ROUTES } from './site/shell/routes';

type PageModule = { default: ComponentType };
const NEW = import.meta.glob<PageModule>('./site/pages/*.tsx', { eager: true });
const OLD = import.meta.glob<PageModule>(
  [
    './pages/Home.tsx',
    './pages/Services.tsx',
    './pages/Solutions.tsx',
    './pages/Pricing.tsx',
    './pages/About.tsx',
    './pages/Contact.tsx',
    './pages/Blog.tsx',
    './pages/BlogPost.tsx',
  ],
  { eager: true },
);

const PAGES: PageTable = {};
for (const r of ROUTES) {
  if (!r.prerender) continue;
  const fresh = r.legacyOnly ? undefined : NEW[`./site/pages/${r.page}.tsx`];
  const mod = fresh ?? OLD[`./pages/${r.page}.tsx`];
  if (mod && !PAGES[r.page]) PAGES[r.page] = { Page: mod.default, legacy: !fresh };
}

// Vite's base without its trailing slash: "" normally, e.g. "/gargoyle" for the GitHub Pages review build.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function render(url: string): { html: string; helmet: HelmetServerState } {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter basename={BASE || '/'} location={BASE + url}>
        <SiteRoutes pages={PAGES} />
      </StaticRouter>
    </HelmetProvider>,
  );
  return { html, helmet: helmetContext.helmet as HelmetServerState };
}

/* The source file of the page a URL renders, as Vite's manifest names it (e.g. src/site/pages/Home.tsx), so the
   prerender can link that page's CSS and preload its JS chunk. */
export function pageSource(url: string): string | null {
  const r = ROUTES.find((x) => x.prerender && matchPath(x.path, url));
  if (!r) return null;
  return !r.legacyOnly && NEW[`./site/pages/${r.page}.tsx`] ? `src/site/pages/${r.page}.tsx` : `src/pages/${r.page}.tsx`;
}
