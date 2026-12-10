import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useAnimation } from '../animations/preferences';
import { ContactButton, ContactMenu, MobileContactSheet } from '../contact/ContactMenu';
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
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const themeButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const contactAnchor = useRef<HTMLDivElement>(null);
  const contactButton = useRef<HTMLButtonElement>(null);
  const mobileContactButton = useRef<HTMLButtonElement>(null);
  const contactReturnFocus = useRef<HTMLElement | null>(null);
  const restoreMobileFocus = useRef(false);
  const { enabled } = useAnimation();
  const mobileOverlayOpen = open || mobileContactOpen;

  const restoreContactFocus = useCallback(() => {
    const trigger = contactReturnFocus.current;
    requestAnimationFrame(() => (trigger?.isConnected ? trigger : contactButton.current)?.focus({ preventScroll: true }));
  }, []);
  const openContact = useCallback((trigger: HTMLElement | null) => {
    contactReturnFocus.current = trigger;
    if (innerWidth <= 900) setMobileContactOpen(true);
    else setContactOpen(true);
  }, []);

  const closeMobileContact = useCallback(() => {
    restoreMobileFocus.current = true;
    setMobileContactOpen(false);
  }, []);

  useLayoutEffect(() => {
    if (!mobileContactOpen) {
      if (restoreMobileFocus.current) {
        restoreMobileFocus.current = false;
        restoreContactFocus();
      }
      return;
    }
    // The modal is portaled to the body, so the application can be inert while it is open.
    const root = document.getElementById('root');
    if (!root) return;
    const wasInert = root.inert;
    root.inert = true;
    return () => { root.inert = wasInert; };
  }, [mobileContactOpen, restoreContactFocus]);

  const closeDesktopContact = useCallback(() => {
    setContactOpen(false);
    restoreContactFocus();
  }, [restoreContactFocus]);

  useEffect(() => {
    const onExternalOpen = (event: Event) => {
      const trigger = (event as CustomEvent<{ trigger: Element | null }>).detail?.trigger;
      openContact(trigger instanceof HTMLElement ? trigger : null);
    };
    window.addEventListener('websy:open-contact', onExternalOpen);
    return () => window.removeEventListener('websy:open-contact', onExternalOpen);
  }, [openContact]);

  useEffect(() => {
    if (!mobileOverlayOpen) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prior; };
  }, [mobileOverlayOpen]);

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
    const frame = mobileContactOpen ? 0 : requestAnimationFrame(() => {
      if (!menu.current?.contains(document.activeElement)) menu.current?.querySelector('a')?.focus();
    });
    const onKey = (event: KeyboardEvent) => {
      if (mobileContactOpen) return;
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
      if (event.key !== 'Tab') return;
      const items = [...(menu.current?.querySelectorAll<HTMLElement>('a, button') ?? [])];
      if (event.shiftKey && document.activeElement === contactButton.current) { event.preventDefault(); items.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); contactButton.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('keydown', onKey); };
  }, [open, mobileContactOpen]);

  useEffect(() => {
    const onResize = () => {
      if (innerWidth > 900) {
        setOpen(false);
        if (mobileContactOpen) {
          contactReturnFocus.current = contactButton.current;
          closeMobileContact();
        }
      } else if (contactOpen) setContactOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileContactOpen, contactOpen, closeMobileContact]);

  useEffect(() => {
    if (!contactOpen) return;
    const frame = requestAnimationFrame(() => contactAnchor.current?.querySelector<HTMLElement>('.contact-menu-item')?.focus({ preventScroll: true }));
    const onPointerDown = (event: PointerEvent) => {
      if (!contactAnchor.current?.contains(event.target as Node)) setContactOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); closeDesktopContact(); }
    };
    const onFocus = (event: FocusEvent) => {
      if (!contactAnchor.current?.contains(event.target as Node)) setContactOpen(false);
    };
    const onResize = () => { if (innerWidth <= 900) setContactOpen(false); };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('focusin', onFocus);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('focusin', onFocus);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [contactOpen, closeDesktopContact]);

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
        <ThemeToggle buttonRef={themeButton} />
        <div ref={contactAnchor} className="desktop-contact">
          <ContactButton open={contactOpen || mobileContactOpen} onClick={() => {
            if (contactOpen) setContactOpen(false);
            else openContact(contactButton.current);
          }} buttonRef={contactButton} controls={mobileContactOpen ? 'mobile-contact-sheet' : 'contact-menu'} enabled={enabled} />
          <AnimatePresence initial={false}>{contactOpen && <ContactMenu enabled={enabled} onNavigate={closeDesktopContact} />}</AnimatePresence>
        </div>
        <button ref={menuButton} type="button" className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    <AnimatePresence>{open && <motion.div ref={menu} id="mobile-menu" className="mobile-menu" initial={enabled ? { opacity: 0, y: -12 } : false} animate={{ opacity: 1, y: 0 }} exit={enabled ? { opacity: 0, y: -12 } : undefined} transition={{ duration: enabled ? .25 : 0 }}>
      <nav aria-label="Mobile navigation">{sections.map(({ id, label }, index) => <motion.a key={id} href={`#${id}`} onClick={close} aria-current={active === id ? 'location' : undefined} initial={enabled ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} transition={{ delay: enabled ? index * .035 : 0 }}>{label}</motion.a>)}
        <ContactButton open={mobileContactOpen} onClick={() => openContact(mobileContactButton.current)} buttonRef={mobileContactButton} mobile controls="mobile-contact-sheet" enabled={enabled} />
      </nav>
    </motion.div>}</AnimatePresence>
    <AnimatePresence initial={false}>{mobileContactOpen && <MobileContactSheet enabled={enabled} onClose={closeMobileContact} />}</AnimatePresence>
  </header>;
}
