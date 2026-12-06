import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { gsap } from '../animations/platform';
import { useAnimation } from '../animations/preferences';
import { ContactPlatformIcon } from '../contact/ContactMenu';
import { WebsyMark } from '../ui/Primitives';
import { contactChannels, contactDetails, requestContactMenu } from '../../data/contact';

export function Footer() {
  const footer = useRef<HTMLElement>(null);
  const { enabled, paused, toggle } = useAnimation();
  const socialLinks = contactChannels.filter((channel) => channel.id !== 'email' && channel.href);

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
    if (location.hash !== '#home') history.pushState(null, '', '#home');
    window.scrollTo({ top: 0, behavior: enabled ? 'smooth' : 'instant' });
  };

  return <footer ref={footer} className="site-footer footer-redesign">
    <div className="container-width footer-bottom">
      <a className="footer-logo" href="#home" aria-label="Websy home" data-footer-reveal><WebsyMark /><span>Websy<span>.</span></span></a>
      <nav className="footer-bottom-nav" aria-label="Footer navigation">
        <a href={contactDetails.cv} target="_blank" rel="noopener noreferrer" className="footer-chip footer-chip--accent" data-footer-reveal>View my CV <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href="#about" className="footer-chip" data-footer-reveal>About me</a>
        <a href="#projects" className="footer-chip" data-footer-reveal>Selected work</a>
        <button type="button" className="footer-chip" onClick={requestContactMenu} data-footer-reveal>All socials <ArrowUpRight size={15} aria-hidden="true" /></button>
        {socialLinks.map((channel) => <a key={channel.id} href={channel.href} target="_blank" rel="noopener noreferrer" className="footer-social" aria-label={channel.label} data-footer-reveal><ContactPlatformIcon id={channel.id} size={16} /></a>)}
      </nav>
      <div className="footer-end" data-footer-reveal>
        <span>© {new Date().getFullYear()} Websy</span>
        <button type="button" className="footer-motion" onClick={toggle} aria-pressed={paused}>{paused ? 'Resume motion' : 'Pause motion'}</button>
        <a href="#home" className="footer-back-top" onClick={backToTop} aria-label="Back to top"><ArrowUp size={19} aria-hidden="true" /></a>
      </div>
    </div>
  </footer>;
}
