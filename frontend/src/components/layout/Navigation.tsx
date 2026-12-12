import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { contactDetails, publicEmail } from '../../data/contact';
import { useAnimation } from '../animations/preferences';
import { ContactButton, ContactMenu, MobileContactSheet } from '../contact/ContactMenu';
import { ThemeToggle } from '../theme/ThemeToggle';
import { WebsyMark } from '../ui/Primitives';

const sections = [
  { id: 'work', label: 'Work', to: '/projects' },
  { id: 'services', label: 'Services', to: '/#services' },
  { id: 'packages', label: 'Packages', to: '/packages' },
  { id: 'about', label: 'About', to: '/about' },
] as const;
const MobileLink = motion.create(Link);

export function Navigation() {
  const { pathname, hash } = useLocation();
  const active = pathname.startsWith('/projects') ? 'work' : pathname === '/' ? hash.slice(1) : pathname.slice(1);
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
  return <header className={`site-header on-light${open ? ' is-open' : ''}`}>
    <div className="site-header-inner container-width">
      <Link className="brand" to="/" aria-label="Websy home" onClick={close}><WebsyMark /><span>Websy<span className="brand-period">.</span></span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {sections.map(({ id, label, to }) => <Link key={id} to={to} className="nav-link" aria-current={active === id ? (id === 'services' ? 'location' : 'page') : undefined}>
          {label}{active === id && <motion.span className="nav-indicator" layoutId={enabled ? 'active-section' : undefined} transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
        </Link>)}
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
      <nav aria-label="Mobile navigation">{sections.map(({ id, label, to }, index) => <MobileLink key={id} to={to} onClick={close} aria-current={active === id ? (id === 'services' ? 'location' : 'page') : undefined} initial={enabled ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} transition={{ delay: enabled ? index * .035 : 0 }}>{label}<ArrowUpRight size={21} aria-hidden="true" /></MobileLink>)}
        <ContactButton open={mobileContactOpen} onClick={() => openContact(mobileContactButton.current)} buttonRef={mobileContactButton} mobile controls="mobile-contact-sheet" enabled={enabled} />
      </nav>
      <div className="studio-mobile-nav-links">
        <a href={contactDetails.cv} target="_blank" rel="noopener noreferrer">View my CV <ArrowUpRight size={15} aria-hidden="true" /></a>
        {publicEmail && <a href={publicEmail.href}>Email <ArrowUpRight size={15} aria-hidden="true" /></a>}
      </div>
    </motion.div>}</AnimatePresence>
    <AnimatePresence initial={false}>{mobileContactOpen && <MobileContactSheet enabled={enabled} onClose={closeMobileContact} />}</AnimatePresence>
  </header>;
}
