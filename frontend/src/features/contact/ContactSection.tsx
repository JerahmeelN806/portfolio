import { ArrowUpRight, Mail } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../components/animations/platform';
import { useAnimation } from '../../components/animations/preferences';
import { Footer } from '../../components/layout/Footer';
import { MagneticButton } from '../../components/ui/Primitives';
import { contactDetails, publicEmail, requestContactMenu } from '../../data/contact';
import { ContactForm } from './ContactForm';

export function ContactSection() {
  const stage = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();

  useLayoutEffect(() => {
    if (!enabled || !stage.current) return;
    const context = gsap.context(() => {
      gsap.from('.contact-headline-ink', {
        yPercent: 105, opacity: .35, duration: .92, stagger: .12, ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: stage.current, start: 'top 77%', once: true },
      });
      gsap.from('.contact-stage-reveal', {
        y: 24, opacity: 0, duration: .75, stagger: .1, ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: stage.current, start: 'top 70%', once: true },
      });
    }, stage);
    return () => context.revert();
  }, [enabled]);

  return <section id="contact" className="contact-section contact-editorial-section" aria-labelledby="contact-title">
    <div className="contact-editorial-shell">
      <div ref={stage} className="container-width contact-stage">
        <div className="contact-stage-rule contact-stage-reveal"><span className="contact-index">04 / CONTACT</span></div>
        <h2 id="contact-title" className="contact-headline" aria-label="Have a project in mind? Let's build something.">
          <span className="contact-headline-mask" aria-hidden="true"><span className="contact-headline-ink">Have a project in mind?</span></span>
          <span className="contact-headline-mask contact-headline-mask--accent" aria-hidden="true"><span className="contact-headline-ink">Let&apos;s build something.</span></span>
        </h2>
        <div className="contact-stage-bottom">
          <div className="contact-stage-copy contact-stage-reveal">
            <p>From an idea to a fully functional digital product. I&apos;m open to discussing projects, collaborations and development opportunities.</p>
            {publicEmail && <a className="contact-email-link" href={publicEmail.href}><Mail size={17} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </div>
          <div className="contact-stage-actions contact-stage-reveal">
            <MagneticButton variant="primary" className="contact-primary-action" onClick={requestContactMenu}>Let&apos;s Talk <ArrowUpRight size={18} aria-hidden="true" /></MagneticButton>
            <MagneticButton href={contactDetails.cv} target="_blank" rel="noopener noreferrer" className="contact-secondary-action">View my CV <ArrowUpRight size={18} aria-hidden="true" /></MagneticButton>
          </div>
        </div>
      </div>
      {publicEmail && <details className="container-width contact-brief">
        <summary><span>Have the details ready?</span><strong>Write a project brief <ArrowUpRight size={18} aria-hidden="true" /></strong></summary>
        <div className="contact-brief-body"><p>Your message opens as an email draft, ready for you to review and send.</p><ContactForm /></div>
      </details>}
      <Footer />
    </div>
  </section>;
}
