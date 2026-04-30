import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Services from './pages/Services';
import Solutions from './pages/Solutions';
import About from './pages/About';
import Contact from './pages/Contact';
import Pricing from './pages/Pricing';
import Account from './pages/Account';
import DesignSystem from './pages/DesignSystem';
import { useEffect } from 'react';
import PageLoader from './components/PageLoader';

function RouteTransitions() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo({ top: 0 });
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
        <Route path="/design-system" element={<DesignSystem />} />
      </Routes>
    </div>
  );
}

function Layout() {
  return (
    <div className="min-h-screen">
      <PageLoader />
      <Navigation />
      <RouteTransitions />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
