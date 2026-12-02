import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAnimation } from '../animations/preferences';
import { Brand, MagneticButton } from '../ui/Primitives';

const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();
  const { pathname } = useLocation();
  const openForPath = useRef(pathname);
  const showMenu = open && openForPath.current === pathname;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!showMenu) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => menu.current?.querySelector('a')?.focus());
    const close = () => { setOpen(false); menuButton.current?.focus(); };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key !== 'Tab') return;
      const links = Array.from(menu.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
      const first = links[0];
      const last = links.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); menuButton.current?.focus(); }
      else if (event.shiftKey && document.activeElement === menuButton.current) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); menuButton.current?.focus(); }
      else if (!event.shiftKey && document.activeElement === menuButton.current) { event.preventDefault(); first?.focus(); }
    };
    const desktop = matchMedia('(min-width: 881px)');
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', close);
      document.body.style.overflow = previousOverflow;
    };
  }, [showMenu]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${showMenu ? ' is-open' : ''}`}>
      <div className="site-header-inner container-width">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <LayoutGroup id="desktop-navigation">
            {nav.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'} className="nav-link">
                {({ isActive }) => <>{label}{isActive && <motion.span className="nav-indicator" layoutId={enabled ? 'nav-indicator' : undefined} transition={{ type: 'spring', stiffness: 390, damping: 32 }} />}</>}
              </NavLink>
            ))}
          </LayoutGroup>
        </nav>
        <div className="nav-cta"><MagneticButton to="/contact">Let’s Talk <ArrowUpRight size={15} /></MagneticButton></div>
        <button ref={menuButton} className="menu-button button button--icon" aria-label={showMenu ? 'Close menu' : 'Open menu'}
          aria-expanded={showMenu} aria-controls="mobile-menu" onClick={() => { openForPath.current = pathname; setOpen(!showMenu); }}>
          <AnimatePresence initial={false} mode="wait">
            <motion.span key={showMenu ? 'close' : 'menu'} initial={enabled ? { rotate: -35, opacity: 0 } : false}
              animate={{ rotate: 0, opacity: 1 }} exit={enabled ? { rotate: 35, opacity: 0 } : undefined} transition={{ duration: 0.13 }}>
              {showMenu ? <X size={21} /> : <Menu size={22} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <AnimatePresence>
        {showMenu && (
          <motion.div id="mobile-menu" className="mobile-menu" ref={menu}
            initial={enabled ? { clipPath: 'inset(0 0 100% 0)' } : false} animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={enabled ? { clipPath: 'inset(0 0 100% 0)' } : undefined} transition={{ duration: enabled ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}>
            <nav aria-label="Mobile navigation">
              {nav.map(({ to, label }, index) => (
                <motion.div key={to} initial={enabled ? { y: 20, opacity: 0 } : false} animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: enabled ? 0.035 * index : 0 }}>
                  <NavLink to={to} end={to === '/'} onClick={() => { setOpen(false); if (pathname === to) menuButton.current?.focus(); }}>{label}<ArrowUpRight size={22} /></NavLink>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
