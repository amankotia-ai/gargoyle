import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import '../design/site.css';
import './shell.css';
import Navigation from './Navigation';
import Footer from './Footer';
import Consent from './Consent';

/* The shell around every route: navigation, the page, the Night footer, cookie consent.
   Pages render only their own sections (no nav, no footer) and set their own <Helmet> title and description. */
export default function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return (
    <>
      <a className="g-skip" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">{children}</main>
      <Footer />
      <Consent />
    </>
  );
}
