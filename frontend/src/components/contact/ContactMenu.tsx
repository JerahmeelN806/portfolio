import { ArrowUpRight, Check, Copy, FileText, Globe, X } from 'lucide-react';
import { motion, useIsPresent } from 'motion/react';
import { FaDiscord, FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Ref } from 'react';
import { createPortal } from 'react-dom';
import { contactChannels, cvDestination } from '../../data/contact';
import type { ContactDestination, ContactId } from '../../data/contact';

const ease = [0.22, 1, 0.36, 1] as const;
export function ContactPlatformIcon({ id, size = 20 }: { id: ContactId; size?: number }) {
  if (id === 'cv') return <FileText size={size} strokeWidth={1.8} aria-hidden="true" />;
  const icons: Partial<Record<ContactId, typeof FaGithub>> = { linkedin: FaLinkedinIn, github: FaGithub, email: MdEmail, whatsapp: FaWhatsapp, discord: FaDiscord };
  const Icon = icons[id] ?? Globe;
  return <Icon size={size} aria-hidden="true" />;
}

export function ContactButton({ open, onClick, buttonRef, mobile = false, controls, enabled }: {
  open: boolean;
  onClick: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
  mobile?: boolean;
  controls: string;
  enabled: boolean;
}) {
  return <motion.button ref={buttonRef} type="button"
    className={`contact-trigger${mobile ? ' contact-trigger--mobile' : ''}`}
    aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? controls : undefined}
    onClick={onClick} whileTap={enabled ? { scale: .97 } : undefined}>
    <span>Let&apos;s Talk</span>
    <motion.span className="contact-trigger-arrow" aria-hidden="true"
      animate={{ rotate: open ? 90 : 0 }} transition={{ duration: enabled ? .22 : 0, ease }}>
      <ArrowUpRight size={17} strokeWidth={1.9} />
    </motion.span>
  </motion.button>;
}

export function ContactMenuItem({ destination, index, enabled, onNavigate }: {
  destination: ContactDestination;
  index: number;
  enabled: boolean;
  onNavigate: () => void;
}) {
  const [copyStatus, setCopyStatus] = useState('');
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);
  const content = <>
    <span className="contact-menu-icon" aria-hidden="true"><ContactPlatformIcon id={destination.id} /></span>
    <span className="contact-menu-item-copy"><strong>{destination.label}</strong><small>{destination.detail}</small></span>
    {destination.copyText ? (copyStatus === 'Copied to clipboard' ? <Check className="contact-menu-item-arrow" size={16} aria-hidden="true" /> : <Copy className="contact-menu-item-arrow" size={16} aria-hidden="true" />)
      : <ArrowUpRight className="contact-menu-item-arrow" size={16} aria-hidden="true" />}
  </>;
  const animation = {
    initial: enabled ? { opacity: 0, y: 8 } : false,
    animate: { opacity: 1, y: 0 },
    transition: { duration: enabled ? .26 : 0, delay: enabled ? .07 + index * .045 : 0, ease },
  };
  if (destination.copyText) return <motion.button type="button" className="contact-menu-item contact-menu-item--copy" aria-label={`Copy ${destination.label} username`}
    onClick={async () => {
      try { await navigator.clipboard.writeText(destination.copyText!); setCopyStatus('Copied to clipboard'); }
      catch { setCopyStatus('Unable to copy'); }
      if (timeout.current) clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setCopyStatus(''), 2600);
    }} {...animation}>{content}<span className="sr-only" role="status" aria-live="polite">{copyStatus}</span>
      <motion.span className="contact-copy-toast" aria-hidden="true" initial={false}
        animate={{ opacity: copyStatus === 'Copied to clipboard' ? 1 : 0, y: enabled && copyStatus !== 'Copied to clipboard' ? 5 : 0 }}
        transition={{ duration: enabled ? .2 : 0 }}>
        <Check size={13} /> Copied
      </motion.span>
    </motion.button>;
  return <motion.a className={destination.id === 'cv' ? 'contact-menu-item contact-menu-item--cv' : 'contact-menu-item'} href={destination.href}
    target={destination.newTab ? '_blank' : undefined} rel={destination.newTab ? 'noopener noreferrer' : undefined}
    onClick={onNavigate} {...animation}>{content}</motion.a>;
}

function ContactPanelContent({ titleId, enabled, onNavigate }: { titleId: string; enabled: boolean; onNavigate: () => void }) {
  return <div className="contact-panel-content">
    <p id={titleId} className="contact-menu-eyebrow">How would you like to talk?</p>
    {contactChannels.length > 0 && <><div className="contact-menu-list">
      {contactChannels.map((destination, index) => <ContactMenuItem key={destination.id} destination={destination} index={index} enabled={enabled} onNavigate={onNavigate} />)}
    </div>
    <div className="contact-menu-divider" role="separator" /></>}
    <ContactMenuItem destination={cvDestination} index={contactChannels.length} enabled={enabled} onNavigate={onNavigate} />
  </div>;
}

export function ContactMenu({ enabled, onNavigate }: { enabled: boolean; onNavigate: () => void }) {
  const present = useIsPresent();
  return <motion.div id="contact-menu" className="contact-popover" role="dialog" aria-labelledby="contact-menu-title"
    inert={!present}
    initial={enabled ? { opacity: 0, y: -8, scale: .96 } : false}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={enabled ? { opacity: 0, y: -6, scale: .98 } : undefined}
    transition={{ duration: enabled ? .26 : 0, ease }}>
    <ContactPanelContent titleId="contact-menu-title" enabled={enabled} onNavigate={onNavigate} />
  </motion.div>;
}

export function MobileContactSheet({ enabled, onClose }: { enabled: boolean; onClose: () => void }) {
  const present = useIsPresent();
  const sheet = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!present) return;
    const frame = requestAnimationFrame(() => closeButton.current?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return; }
      if (event.key !== 'Tab') return;
      const focusable = [...(sheet.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]') ?? [])];
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!sheet.current?.contains(document.activeElement)) { event.preventDefault(); first?.focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, present]);

  return createPortal(<motion.div className="contact-sheet-layer" inert={!present}
    data-contact-motion={enabled ? 'on' : 'off'}
    initial={enabled ? { opacity: 0 } : false} animate={{ opacity: 1 }} exit={enabled ? { opacity: 0 } : undefined}
    transition={{ duration: enabled ? .24 : 0 }}>
    <div className="contact-sheet-backdrop" onPointerDown={onClose} aria-hidden="true" />
    <motion.div ref={sheet} id="mobile-contact-sheet" className="contact-sheet" role="dialog" aria-modal="true" aria-labelledby="mobile-contact-title"
      initial={enabled ? { y: '100%' } : false} animate={{ y: 0 }} exit={enabled ? { y: '100%' } : undefined}
      transition={{ duration: enabled ? .38 : 0, ease }}>
      <span className="contact-sheet-handle" aria-hidden="true" />
      <div className="contact-sheet-header"><h2 id="mobile-contact-title">Let&apos;s Talk<span>.</span></h2>
        <button ref={closeButton} type="button" aria-label="Close contact sheet" onClick={onClose}><X size={21} /></button>
      </div>
      <ContactPanelContent titleId="mobile-contact-options-title" enabled={enabled} onNavigate={onClose} />
    </motion.div>
  </motion.div>, document.body);
}
