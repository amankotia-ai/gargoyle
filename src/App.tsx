import { lazy, type ComponentType } from 'react';
import SiteRoutes, { type PageTable } from './site/shell/SiteRoutes';
import { ROUTES } from './site/shell/routes';

/* Client routing. Each route renders src/site/pages/<Name>.tsx when that file exists, otherwise the old
   src/pages/<Name>.tsx (src/site/shell/routes.ts lists the routes), inside the new shell. Pages load lazily,
   one chunk each. The Router itself comes from the entry (main.tsx here, entry-server.tsx for the prerender). */
type PageModule = { default: ComponentType };
const NEW = import.meta.glob<PageModule>('./site/pages/*.tsx');
const OLD = import.meta.glob<PageModule>('./pages/*.tsx');

const PAGES: PageTable = {};
for (const r of ROUTES) {
  const fresh = r.legacyOnly ? undefined : NEW[`./site/pages/${r.page}.tsx`];
  const load = fresh ?? OLD[`./pages/${r.page}.tsx`];
  if (load && !PAGES[r.page]) PAGES[r.page] = { Page: lazy(load), legacy: !fresh };
}

export default function App() {
  return <SiteRoutes pages={PAGES} />;
}
