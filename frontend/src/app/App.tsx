import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionProvider } from '../components/animations/MotionProvider';
import { Intro } from '../components/animations/Intro';
import { useAnimation } from '../components/animations/preferences';
import { Atmosphere } from '../components/effects/Atmosphere';
import { Footer } from '../components/layout/Footer';
import { Navigation } from '../components/layout/Navigation';
import { NotFound } from '../pages/NotFound';

const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const Projects = lazy(() => import('../pages/Projects'));
const CaseStudy = lazy(() => import('../pages/CaseStudy'));
const Skills = lazy(() => import('../pages/Skills'));
const Experience = lazy(() => import('../pages/Experience'));
const Contact = lazy(() => import('../pages/Contact'));

const titleByPath: Record<string, string> = { '/': 'Jerahmeel Njoku', '/about': 'About', '/projects': 'Projects', '/skills': 'Skills', '/experience': 'Experience', '/contact': 'Contact' };

function ScrollProgress() {
  const { enabled } = useAnimation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 165, damping: 32 });
  return <motion.div className="scroll-progress" style={{ scaleX: enabled ? scaleX : scrollYProgress }} aria-hidden="true" />;
}

function Shell() {
  const location = useLocation();
  const { pathname } = location;
  const { enabled } = useAnimation();
  const [introReady, setIntroReady] = useState(false);
  const onReady = useCallback(() => setIntroReady(true), []);
  const mainRef = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.title = `Websy — ${titleByPath[pathname] ?? (pathname.startsWith('/projects/') ? 'Case Study' : 'Page not found')}`;
    if (previousPath.current !== pathname) mainRef.current?.focus({ preventScroll: true });
    previousPath.current = pathname;
  }, [pathname]);

  return (
    <>
      <Intro onReady={onReady} />
      <div className="site-shell" inert={!introReady}>
        <a className="skip-link" href="#main">Skip to content</a>
        <Atmosphere />
        <Navigation />
        <ScrollProgress />
        <main id="main" ref={mainRef} tabIndex={-1}>
          {introReady && (
            <motion.div key={pathname} className="route-view" initial={enabled ? { opacity: 0.56, clipPath: 'inset(2% 0 0 0)' } : false}
              animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)', transitionEnd: { clipPath: 'none' } }}
              transition={{ duration: enabled ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}>
              <Suspense fallback={<div className="route-loading container-width" role="status">Loading page…</div>}>
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/projects/:slug" element={<CaseStudy />} />
                  <Route path="/skills" element={<Skills />} />
                  <Route path="/experience" element={<Experience />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </motion.div>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
}

export function App() {
  return <MotionProvider><Shell /></MotionProvider>;
}
