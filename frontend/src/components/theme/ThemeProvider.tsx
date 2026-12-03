import { flushSync } from 'react-dom';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export type Theme = 'light' | 'dark';

type ThemeContextValue = {
  theme: Theme;
  setTheme: (next: Theme, origin?: HTMLElement) => void;
  toggleTheme: (origin?: HTMLElement) => void;
};

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const storageKey = 'websy-theme';

function initialTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setCurrentTheme] = useState<Theme>(initialTheme);
  const fallbackTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(fallbackTimer.current), []);

  const setTheme = useCallback((next: Theme, origin?: HTMLElement) => {
    if (document.documentElement.dataset.theme === next) return;
    const root = document.documentElement;
    window.clearTimeout(fallbackTimer.current);
    delete root.dataset.themeTransition;
    const update = () => {
      flushSync(() => setCurrentTheme(next));
      root.dataset.theme = next;
      try { localStorage.setItem(storageKey, next); } catch { /* Storage may be unavailable. */ }
    };

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const transitionDocument = document as TransitionDocument;
    if (reducedMotion) { update(); return; }

    if (origin && transitionDocument.startViewTransition) {
      const bounds = origin.getBoundingClientRect();
      const x = bounds.left + bounds.width / 2;
      const y = bounds.top + bounds.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const transition = transitionDocument.startViewTransition(update);
      transition.ready.then(() => {
        root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 550, easing: 'cubic-bezier(.22, 1, .36, 1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(() => { /* A canceled transition still applies the new theme. */ });
      return;
    }

    root.dataset.themeTransition = 'fallback';
    update();
    fallbackTimer.current = window.setTimeout(() => { delete root.dataset.themeTransition; }, 380);
  }, []);

  const toggleTheme = useCallback((origin?: HTMLElement) => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', origin);
  }, [setTheme]);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
