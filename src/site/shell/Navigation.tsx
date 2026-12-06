import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Brand from './Brand';
import { NAV_LINKS } from './routes';

/* design-system/components/Navigation: a fixed 72px bar, transparent over the hero, solid (veil, blur, hairline)
   after 40px of scroll. Brand in columns 1 to 3, five links in 4 to 9, the compact button in 10 to 12.
   Below 980px the links fold into a menu sheet (the design system leaves that sheet open; this is a proposal). */
export default function Navigation() {
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const wide = window.matchMedia('(min-width: 981px)');
    const close = () => { if (wide.matches) setOpen(false); };
    document.documentElement.classList.add('g-menu-open');
    window.addEventListener('keydown', esc);
    wide.addEventListener('change', close);
    return () => {
      document.documentElement.classList.remove('g-menu-open');
      window.removeEventListener('keydown', esc);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <nav className={`g-nav g-grid${solid || open ? ' solid' : ''}${open ? ' is-open' : ''}`} aria-label="Main">
      <Brand />
      <div className="g-nav__links">
        {NAV_LINKS.map((l) => (
          <NavLink key={l.to} to={l.to}>{l.label}</NavLink>
        ))}
      </div>
      <Link className="g-btn g-btn--sm" to="/contact"><i></i>Book a consultation</Link>
      <button
        type="button"
        className="g-nav__menu"
        aria-expanded={open}
        aria-controls="g-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <div className="g-menu" id="g-menu" hidden={!open}>
        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l.to}><NavLink to={l.to}>{l.label}</NavLink></li>
          ))}
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
        <Link className="g-btn g-btn--block" to="/contact"><i></i>Book a consultation</Link>
      </div>
    </nav>
  );
}
