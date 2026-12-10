import { Link, useLocation } from 'react-router-dom';
import Brand from './Brand';
import NightHouse from './NightHouse';
import { ROUTES } from './routes';

/* design-system/components/Footer: the Night section. A centred closing call to action, then the link columns and
   the legal line. Always data-theme="dark". */
const SYSTEMS = [
  { to: '/solutions#lighting', label: 'Lighting' },
  { to: '/solutions#shades', label: 'Shades' },
  { to: '/solutions#climate', label: 'Climate' },
  { to: '/solutions#access', label: 'Access' },
  { to: '/solutions#cameras', label: 'Cameras' },
];
const COMPANY = [
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/blog', label: 'Journal' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  const { pathname } = useLocation();
  // The contact page is the booking page itself, so it ends on the links alone.
  const cta = pathname !== '/contact';
  // Pages flagged nightHouse end on the lit house rising out of the footer, with the CTA under it.
  const night = cta && ROUTES.some((r) => r.nightHouse && r.path === pathname);
  const openCookies = () => window.dispatchEvent(new Event('gargoyle:cookieprefs'));

  return (
    <footer className={`g-end${cta ? '' : ' g-end--plain'}${night ? ' g-end--night' : ''}`} data-theme="dark">
      {night && <NightHouse />}
      {cta && (
        <div className="g-cta">
          <h2 className="g-display">See it in your own house.</h2>
          <Link className="g-btn" to="/contact"><i></i>Book a consultation</Link>
        </div>
      )}
      <div className="g-foot g-grid">
        <Brand tone="light" />
        <div className="f-col">
          <h4>Systems</h4>
          <ul>{SYSTEMS.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
        </div>
        <div className="f-col">
          <h4>Company</h4>
          <ul>{COMPANY.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
        </div>
        <div className="f-col">
          <h4>Studio</h4>
          <ul>
            <li>Siliguri, West Bengal</li>
            <li>Installing across India</li>
            <li><a href="mailto:hello@gargoyle.in">hello@gargoyle.in</a></li>
          </ul>
        </div>
        <div className="g-legal">
          <span>© 2026 Gargoyle</span>
          <button type="button" onClick={openCookies}>Cookie settings</button>
        </div>
      </div>
    </footer>
  );
}
