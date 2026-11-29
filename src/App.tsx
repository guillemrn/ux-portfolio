import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { useEffect } from 'react';
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"
import { SEO } from './components/SEO';

// Scroll to top on route change
const AnimatedRoutes = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

// Todo el sitio usa el sistema Aura: cada página trae su propio nav y footer.
const Shell = () => (
  <div className="aura-page min-h-screen flex flex-col">
    <SEO />
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-110 focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded-full focus:font-semibold">
      Saltar al contenido principal
    </a>
    <main id="main-content" className="flex-1 w-full max-w-full overflow-x-hidden">
      <AnimatedRoutes />
    </main>
    <Analytics />
    <SpeedInsights />
  </div>
);

function App() {
  return (
    <Router>
      <MotionConfig reducedMotion="user">
        <Shell />
      </MotionConfig>
    </Router>
  );
}

export default App;
