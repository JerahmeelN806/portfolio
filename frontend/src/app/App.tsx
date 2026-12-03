import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { MotionProvider } from '../components/animations/MotionProvider';
import { Navigation } from '../components/layout/Navigation';
import { ThemeProvider } from '../components/theme/ThemeProvider';

const Home = lazy(() => import('../pages/Home'));

function PublicPortfolio() {
  useEffect(() => { document.title = 'Websy — Jerahmeel Njoku'; }, []);
  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main id="main"><Suspense fallback={<div className="route-loading container-width" role="status">Loading portfolio…</div>}><Home /></Suspense></main>
  </div>;
}

export function App() {
  return <MotionProvider><ThemeProvider><Routes>
    <Route path="/" element={<PublicPortfolio />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></ThemeProvider></MotionProvider>;
}
