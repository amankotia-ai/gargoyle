import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

/* The site's default head tags, one of each. Rendered by SiteRoutes before any page, so a page's own <Helmet>
   tag with the same name, property or rel replaces the default (Helmet keeps the last one) and nothing is ever
   doubled. index.html carries none of these.

   og:title, og:description, twitter:title and twitter:description marked data-mirror take the page's own
   <title> and description in the prerendered HTML (scripts/prerender.js), so a page that sets only its title and
   description still shares under its own name. A page can set them itself to say something else. */
export const SITE = {
  url: 'https://gargoyle.in',
  name: 'Gargoyle',
  locale: 'en_IN',
  title: 'Gargoyle: Apple HomeKit Automation in India',
  description:
    'Gargoyle builds Apple HomeKit smart homes in India. Consultation, design, installation, and lifelong support for lighting, climate, security, and more.',
};

/* Absolute URL of a path: no trailing slash, except the home page itself. */
export const siteUrl = (pathname: string) => SITE.url + (pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/');

export default function Meta() {
  const { pathname } = useLocation();
  const url = siteUrl(pathname);
  return (
    <Helmet>
      <title>{SITE.title}</title>
      <meta name="description" content={SITE.description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content={SITE.locale} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={SITE.title} data-mirror="title" />
      <meta property="og:description" content={SITE.description} data-mirror="description" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={SITE.title} data-mirror="title" />
      <meta name="twitter:description" content={SITE.description} data-mirror="description" />
    </Helmet>
  );
}
