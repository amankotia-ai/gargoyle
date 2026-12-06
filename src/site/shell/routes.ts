/* The site's routes and the page file each one renders. App.tsx (client, lazy) and entry-server.tsx (SSR, eager)
   both read this list: a route renders src/site/pages/<page>.tsx when that file exists, otherwise the old
   src/pages/<page>.tsx, so new pages land in any order. */
export interface SiteRoute {
  path: string;
  page: string;
  /* never looks for a new page: the old page stays */
  legacyOnly?: boolean;
  /* rendered without the shell (no navigation, no footer) */
  bare?: boolean;
  /* pre-rendered to static HTML by scripts/prerender.js */
  prerender?: boolean;
  /* the footer opens on the house at night (design-system/08-section-blends.md, breaker 4) */
  nightHouse?: boolean;
}

export const ROUTES: SiteRoute[] = [
  { path: '/', page: 'Home', prerender: true },
  { path: '/services', page: 'Services', prerender: true },
  { path: '/solutions', page: 'Solutions', prerender: true },
  { path: '/pricing', page: 'Pricing', prerender: true },
  { path: '/about', page: 'About', prerender: true },
  { path: '/contact', page: 'Contact', prerender: true },
  { path: '/blog', page: 'Blog', prerender: true },
  { path: '/blog/:slug', page: 'BlogPost', prerender: true },
  { path: '/account', page: 'Account', legacyOnly: true },
  { path: '/design-system', page: 'DesignSystem', legacyOnly: true, bare: true },
];

/* The five header links (one word each, per design-system/components/Navigation). Contact lives in the button. */
export const NAV_LINKS = [
  { to: '/solutions', label: 'Systems' },
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/blog', label: 'Journal' },
  { to: '/about', label: 'About' },
];
