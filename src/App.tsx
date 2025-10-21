import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Services from './pages/Services';
import Solutions from './pages/Solutions';
import About from './pages/About';
import Contact from './pages/Contact';
import Pricing from './pages/Pricing';
import Account from './pages/Account';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import PageLoader from './components/PageLoader';

function RouteTransitions() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Fade in content safely under StrictMode
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.route-container',
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'all' }
      );
    });

    return () => {
      ctx.revert();
    };
  }, [location.pathname]);

  return (
    <div className="route-container">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/account" element={<Account />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black">
        <PageLoader />
        <Navigation />
        <RouteTransitions />
      </div>
    </Router>
  );
}

export default App;
