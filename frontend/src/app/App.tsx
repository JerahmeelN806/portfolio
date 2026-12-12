import { AnimatePresence, motion } from 'motion/react';
import { lazy, Suspense, useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import type { Location } from 'react-router-dom';
import { MotionProvider } from '../components/animations/MotionProvider';
import { useAnimation } from '../components/animations/preferences';
import { Navigation } from '../components/layout/Navigation';
import { ThemeProvider } from '../components/theme/ThemeProvider';
import { projects } from '../data/projects';
import { ContactSection } from '../features/contact/ContactSection';
import { NotFound } from '../pages/NotFound';

const Home = lazy(() => import('../pages/Home'));
const Projects = lazy(() => import('../pages/Projects'));
const CaseStudy = lazy(() => import('../pages/CaseStudy'));
const About = lazy(() => import('../pages/About'));
const Packages = lazy(() => import('../pages/Packages'));

const pageNames: Record<string, string> = { '/projects': 'All projects', '/packages': 'Development packages', '/about': 'About Jerahmeel Njoku' };

function RouteContent({ location }: { location: Location }) {
  const { enabled } = useAnimation();
  const { pathname, hash, search } = location;

  useLayoutEffect(() => {
    const project = projects.find(({ slug }) => pathname === '/projects/' + slug);
    const title = pageNames[pathname] ?? project?.title;
    document.title = title ? title + ' | Websy' : 'Websy | Jerahmeel Njoku, Full-Stack Developer';
  }, [pathname]);

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
      else if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, search, location.key]);

  return <motion.div className="studio-route"
    initial={enabled ? { opacity: .5, y: 9 } : false}
    animate={{ opacity: 1, y: 0 }}
    exit={enabled ? { opacity: .65, y: -4 } : undefined}
    transition={{ duration: enabled ? .23 : 0, ease: [0.22, 1, 0.36, 1] }}>
    <Routes location={location}>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:slug" element={<CaseStudy />} />
      <Route path="/packages" element={<Packages />} />
      <Route path="/about" element={<About />} />
      <Route path="/work" element={<Navigate to="/projects" replace />} />
      <Route path="/services" element={<Navigate to="/#services" replace />} />
      <Route path="/experience" element={<Navigate to="/#milestones" replace />} />
      <Route path="/skills" element={<Navigate to="/#technology" replace />} />
      <Route path="/contact" element={<Navigate to="/#contact" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </motion.div>;
}

function PublicPortfolio() {
  const location = useLocation();
  return <div className="site-shell websy-studio">
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main id="main" tabIndex={-1}>
      <Suspense fallback={<div className="route-loading container-width" role="status">Loading portfolio…</div>}>
        <AnimatePresence mode="wait" initial={false}>
          <RouteContent key={location.pathname} location={location} />
        </AnimatePresence>
      </Suspense>
      <ContactSection />
    </main>
  </div>;
}

export function App() {
  return <MotionProvider><ThemeProvider><PublicPortfolio /></ThemeProvider></MotionProvider>;
}
