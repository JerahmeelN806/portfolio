import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { RefObject } from 'react';
import { useTheme } from './ThemeProvider';

export function ThemeToggle({ buttonRef }: { buttonRef?: RefObject<HTMLButtonElement | null> }) {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const dark = theme === 'dark';
  return <button ref={buttonRef} type="button" className="theme-toggle"
    aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
    title={`Switch to ${dark ? 'light' : 'dark'} mode`}
    onClick={(event) => toggleTheme(event.currentTarget)}>
    <AnimatePresence mode="wait" initial={false}>
      <motion.span key={theme} aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0, rotate: dark ? -40 : 40, scale: .72 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        exit={reducedMotion ? undefined : { opacity: 0, rotate: dark ? 40 : -40, scale: .72 }}
        transition={{ duration: reducedMotion ? 0 : .22, ease: [0.22, 1, 0.36, 1] }}>
        {dark ? <Sun size={19} strokeWidth={1.7} /> : <Moon size={19} strokeWidth={1.7} />}
      </motion.span>
    </AnimatePresence>
  </button>;
}
