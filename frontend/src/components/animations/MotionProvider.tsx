import Lenis from 'lenis';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { gsap, ScrollTrigger } from './platform';
import { AnimationContext } from './preferences';
import 'lenis/dist/lenis.css';

const scrollPositions = new Map<string, number>();

export function MotionProvider({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const enabled = !prefersReduced && !paused;
  const { key, pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    return () => { history.scrollRestoration = previous; };
  }, []);

  useEffect(() => {
    if (!enabled || !matchMedia('(pointer: fine)').matches) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: false, allowNestedScroll: true });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [enabled]);

  useEffect(() => {
    const target = navigationType === 'POP' ? (scrollPositions.get(key) ?? 0) : 0;
    let frame = 0;
    let observer: ResizeObserver | undefined;
    const move = () => {
      window.scrollTo({ top: target, behavior: 'instant' });
      if (window.scrollY >= target - 2) observer?.disconnect();
    };
    if (target > 0) {
      frame = requestAnimationFrame(move);
      observer = new ResizeObserver(move);
      observer.observe(document.body);
    } else {
      move();
    }
    const stopRestore = () => observer?.disconnect();
    window.addEventListener('wheel', stopRestore, { passive: true });
    window.addEventListener('touchstart', stopRestore, { passive: true });
    const recordScroll = () => scrollPositions.set(key, window.scrollY);
    window.addEventListener('scroll', recordScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', recordScroll);
      window.removeEventListener('wheel', stopRestore);
      window.removeEventListener('touchstart', stopRestore);
    };
  }, [key, pathname, navigationType]);

  return (
    <AnimationContext.Provider value={{ enabled, paused, toggle: () => setPaused((value) => !value) }}>
      <MotionConfig reducedMotion={enabled ? 'never' : 'always'}>
        <div className="motion-root" data-motion={enabled ? 'on' : 'off'}>{children}</div>
      </MotionConfig>
    </AnimationContext.Provider>
  );
}
