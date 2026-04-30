import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { gsap } from 'gsap';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Hide on design-system page only (it has its own inline nav demos)
  const isDesignSystem = location.pathname === '/design-system';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    if (isOpen) {
      gsap.from('.mobile-nav-item', {
        x: -30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }
  }, [isOpen]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/solutions', label: 'Solutions' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/about', label: 'About' },
    { path: '/account', label: 'Account' },
  ];

  if (isDesignSystem) return null;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F1EEE6]/80 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="flex items-center justify-between py-6">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group" aria-label="Gargoyle home">
              <img
                src="/logos/logo.svg"
                alt="Gargoyle logo"
                className="h-[22px] w-auto transition-transform duration-500 group-hover:scale-105"
                style={{ filter: 'brightness(0) contrast(100%) opacity(0.85)' }}
              />
              <img
                src="/logos/text.svg"
                alt="Gargoyle"
                className="h-[11px] w-auto"
                style={{ filter: 'brightness(0) contrast(100%) opacity(0.8)' }}
              />
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-1 py-2 text-[13px] tracking-[0.04em] transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'text-[#2A2D30] font-medium'
                      : 'text-[#2A2D30]/60 font-light hover:text-[#2A2D30]/80'
                  }`}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full bg-[#2A2D30]" />
                  )}
                </Link>
              ))}
            </div>

            {/* Contact Link + Mobile Toggle */}
            <div className="flex items-center gap-6">
              <Link
                to="/contact"
                className="hidden md:inline-flex items-center gap-2 text-[#2A2D30] text-[11px] font-medium tracking-[0.15em] uppercase hover:opacity-50 transition-opacity duration-300 group"
              >
                Contact
                <ArrowRight strokeWidth={2} className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-300" />
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden text-[#2A2D30] p-2 hover:bg-[#2A2D30]/[0.04] rounded-lg transition-colors duration-300"
                aria-label="Toggle menu"
              >
                {isOpen ? <X strokeWidth={1.5} className="w-5 h-5" /> : <Menu strokeWidth={1.5} className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Bottom border */}
          <div className={`h-px transition-colors duration-500 ${scrolled ? 'bg-[#2A2D30]/[0.08]' : 'bg-transparent'}`} />
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-[#F1EEE6]/95 backdrop-blur-xl"
            onClick={() => setIsOpen(false)}
          />
          <div className="relative h-full flex flex-col items-center justify-center gap-10">
            {[...navLinks, { path: '/contact', label: 'Contact' }].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`mobile-nav-item text-2xl tracking-[0.04em] transition-all duration-300 ${
                  location.pathname === link.path
                    ? 'text-[#2A2D30] font-medium'
                    : 'text-[#2A2D30]/60 font-light hover:text-[#2A2D30]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
