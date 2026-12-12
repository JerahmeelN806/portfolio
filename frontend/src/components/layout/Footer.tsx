import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from '../animations/platform';
import { useAnimation } from '../animations/preferences';
import { ContactPlatformIcon } from '../contact/ContactMenu';
import { WebsyMark } from '../ui/Primitives';
import { contactChannels, contactDetails, requestContactMenu } from '../../data/contact';
import type { ContactDestination } from '../../data/contact';
import { profile } from '../../data/profile';

function FooterSocial({ channel }: { channel: ContactDestination }) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);
  const contents = <><ContactPlatformIcon id={channel.id} size={17} /><span className="sr-only">{channel.label}</span></>;

  if (channel.copyText) return <button type="button" className="footer-social footer-social--copy" aria-label={`Copy ${channel.label} username`} data-footer-reveal
    onClick={async () => {
      try {
        await navigator.clipboard.writeText(channel.copyText!);
        setCopied(true);
        if (timeout.current) clearTimeout(timeout.current);
        timeout.current = setTimeout(() => setCopied(false), 2600);
      } catch { setCopied(false); }
    }}>
    {contents}<span className="sr-only" role="status" aria-live="polite">{copied ? 'Copied to clipboard' : ''}</span>
    <span className={`footer-copy-toast${copied ? ' is-visible' : ''}`} aria-hidden="true">Copied</span>
  </button>;

  return <a href={channel.href} target={channel.newTab ? '_blank' : undefined} rel={channel.newTab ? 'noopener noreferrer' : undefined}
    className="footer-social" aria-label={channel.label} data-footer-reveal>{contents}</a>;
}

export function Footer() {
  const footer = useRef<HTMLElement>(null);
  const { enabled, paused, toggle } = useAnimation();
  const socialLinks = contactChannels.filter((channel) => channel.id !== 'email');
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (!enabled || !footer.current) return;
    const context = gsap.context(() => {
      gsap.from('[data-footer-reveal]', {
        opacity: 0, y: 18, stagger: .055, duration: .72, ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: footer.current, start: 'top 92%', once: true },
      });
    }, footer);
    return () => context.revert();
  }, [enabled]);

  const backToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (pathname === '/' && location.hash !== '#home') history.pushState(history.state, '', '#home');
    window.scrollTo({ top: 0, behavior: enabled ? 'smooth' : 'instant' });
    document.querySelector<HTMLElement>('.site-header .brand')?.focus({ preventScroll: true });
  };

  return <footer ref={footer} className="site-footer footer-redesign" role="contentinfo">
    <div className="container-width footer-bottom">
      <div className="footer-topline">
        <div className="footer-identity" data-footer-reveal>
          <Link className="footer-logo" to="/" aria-label="Websy home"><WebsyMark /><span>Websy<span>.</span></span></Link>
          <span className="footer-name">{profile.name}</span>
        </div>
        <nav className="footer-bottom-nav" aria-label="Footer navigation">
          <Link to="/projects" className="footer-text-link" data-footer-reveal>All projects</Link>
          <Link to="/about" className="footer-text-link" data-footer-reveal>About me</Link>
          <a href={contactDetails.cv} target="_blank" rel="noopener noreferrer" className="footer-text-link" data-footer-reveal>View my CV <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
        <div className="footer-socials" aria-label="Social links" role="group">
          {socialLinks.map((channel) => <FooterSocial key={channel.id} channel={channel} />)}
          <button type="button" className="footer-socials-menu" aria-haspopup="dialog" onClick={requestContactMenu} data-footer-reveal>All socials <ArrowUpRight size={14} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="footer-end">
        <span data-footer-reveal>© {new Date().getFullYear()} Websy</span>
        <button type="button" className="footer-motion" onClick={toggle} aria-pressed={paused} data-footer-reveal>{paused ? 'Resume motion' : 'Pause motion'}</button>
        <a href={pathname === '/' ? '#home' : '#main'} className="footer-back-top" onClick={backToTop} data-footer-reveal>Back to top <span><ArrowUp size={17} aria-hidden="true" /></span></a>
      </div>
    </div>
  </footer>;
}
