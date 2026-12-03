import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useAnimation } from '../animations/preferences';
import { ThemeToggle } from '../theme/ThemeToggle';
import { WebsyMark } from '../ui/Primitives';

export const sections = [
  { id: 'home', label: 'Home' }, { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' }, { id: 'about', label: 'About' },
  { id: 'notes', label: 'Notes' }, { id: 'contact', label: 'Contact' },
] as const;

export function Navigation() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const themeButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();

  useEffect(() => {
    let sectionObserver: IntersectionObserver | undefined;
    let frame = 0;
    let currentId = 'home';
    let onScroll = () => {};
    const setup = () => {
      const nodes = sections.map(({ id }) => document.getElementById(id));
      if (nodes.some((node) => !node)) return false;
      const update = () => {
        const current = [...nodes].reverse().find((node) => node && node.getBoundingClientRect().top <= 180);
        const next = current?.id ?? 'home';
        if (next !== currentId) { currentId = next; setActive(next); }
      };
      onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
      sectionObserver = new IntersectionObserver(update, { rootMargin: '-80px 0px -65% 0px', threshold: 0 });
      nodes.forEach((node) => sectionObserver?.observe(node!));
      window.addEventListener('scroll', onScroll, { passive: true });
      update();
      return true;
    };
    const cleanup = () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); sectionObserver?.disconnect(); };
    if (setup()) return cleanup;
    const ready = new MutationObserver(() => { if (setup()) ready.disconnect(); });
    ready.observe(document.getElementById('main') ?? document.body, { childList: true, subtree: true });
    return () => { ready.disconnect(); cleanup(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => menu.current?.querySelector('a')?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
      if (event.key !== 'Tab') return;
      const links = [...(menu.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])];
      if (event.shiftKey && document.activeElement === themeButton.current) { event.preventDefault(); links.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === links.at(-1)) { event.preventDefault(); themeButton.current?.focus(); }
    };
    const onResize = () => { if (innerWidth > 820) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(frame); document.body.style.overflow = prior; window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, [open]);

  const close = () => setOpen(false);
  return <header className={`site-header ${active === 'home' ? 'on-hero' : 'on-light'}${open ? ' is-open' : ''}`}>
    <div className="site-header-inner container-width">
      <a className="brand" href="#home" aria-label="Websy home" onClick={close}><WebsyMark /><span>Websy<span className="brand-period">.</span></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {sections.map(({ id, label }) => <a key={id} href={`#${id}`} className="nav-link" aria-current={active === id ? 'location' : undefined}>
          {label}{active === id && <motion.span className="nav-indicator" layoutId={enabled ? 'active-section' : undefined} transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
        </a>)}
      </nav>
      <div className="nav-actions">
        <a href="#contact" className="nav-contact">Contact me</a>
        <ThemeToggle buttonRef={themeButton} />
        <button ref={menuButton} type="button" className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    <AnimatePresence>{open && <motion.div ref={menu} id="mobile-menu" className="mobile-menu" initial={enabled ? { opacity: 0, y: -12 } : false} animate={{ opacity: 1, y: 0 }} exit={enabled ? { opacity: 0, y: -12 } : undefined} transition={{ duration: enabled ? .25 : 0 }}>
      <nav aria-label="Mobile navigation">{sections.map(({ id, label }, index) => <motion.a key={id} href={`#${id}`} onClick={close} aria-current={active === id ? 'location' : undefined} initial={enabled ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} transition={{ delay: enabled ? index * .035 : 0 }}>{label}</motion.a>)}</nav>
    </motion.div>}</AnimatePresence>
  </header>;
}
