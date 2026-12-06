import { Link, useLocation } from 'react-router-dom';
import Brand from './Brand';
import NightHouse from './NightHouse';
import { ROUTES } from './routes';

/* design-system/components/Footer: the Night section. A closing call to action beside a house elevation whose
   windows light when the pointer enters, then the link columns and the legal line. Always data-theme="dark". */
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
  // Pages flagged nightHouse end on the lit house rising out of the footer; the CTA then stands under it alone.
  const night = cta && ROUTES.some((r) => r.nightHouse && r.path === pathname);
  const openCookies = () => window.dispatchEvent(new Event('gargoyle:cookieprefs'));

  return (
    <footer className={`g-end${cta ? '' : ' g-end--plain'}${night ? ' g-end--night' : ''}`} data-theme="dark">
      {night && <NightHouse />}
      {cta && (
        <div className={`g-cta g-grid${night ? ' g-cta--night' : ''}`}>
          <div>
            <h2 className="g-display">See it in your own house.</h2>
            <Link className="g-btn" to="/contact"><i></i>Book a consultation</Link>
          </div>
          {!night && <svg className="g-elev" viewBox="0 0 640 300" aria-hidden="true">
            <rect className="glow" x="92" y="196" width="160" height="92" />
            <rect className="glow" x="380" y="196" width="104" height="60" />
            <rect className="glow" x="160" y="96" width="220" height="50" />
            <path className="lt" d="M0 290 H640" />
            <path d="M40 290 H600" />
            <rect x="70" y="170" width="440" height="120" />
            <rect x="130" y="70" width="380" height="100" />
            <path d="M118 70 H522" />
            <rect x="92" y="196" width="160" height="92" /><path d="M172 196 V288" />
            <rect x="280" y="190" width="64" height="100" /><path d="M332 236 V254" />
            <rect x="380" y="196" width="104" height="60" />
            <rect x="160" y="96" width="220" height="50" /><path d="M215 96 V146 M270 96 V146 M325 96 V146" />
            <rect x="420" y="96" width="60" height="50" />
            <path className="lt" d="M560 290 V200 M548 290 C548 240 572 240 572 200 M560 200 C540 180 580 180 560 160" />
          </svg>}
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
