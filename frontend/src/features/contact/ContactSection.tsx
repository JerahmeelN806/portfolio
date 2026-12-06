import { ArrowUpRight, Mail } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../components/animations/platform';
import { useAnimation } from '../../components/animations/preferences';
import { Footer } from '../../components/layout/Footer';
import { MagneticButton } from '../../components/ui/Primitives';
import { requestContactMenu } from '../../data/contact';
import { profile } from '../../data/profile';
import { ContactForm } from './ContactForm';

export function ContactSection() {
  const stage = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();

  useLayoutEffect(() => {
    if (!enabled || !stage.current) return;
    const context = gsap.context(() => {
      gsap.from('.contact-headline-ink', {
        yPercent: 108, opacity: .4, duration: 1.05, stagger: .13, ease: 'power3.out',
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
        <span className="contact-index contact-stage-reveal">04 / CONTACT</span>
        <h2 id="contact-title" className="contact-headline" aria-label="Have a project in mind? Let's build something.">
          <span className="contact-headline-mask" aria-hidden="true"><span className="contact-headline-ink">Have a project in mind?</span></span>
          <span className="contact-headline-mask" aria-hidden="true"><span className="contact-headline-ink">Let&apos;s build something<span className="contact-headline-period">.</span></span></span>
        </h2>
        <div className="contact-stage-bottom">
          <div className="contact-stage-copy contact-stage-reveal">
            <p>Have an idea for a website, web application or digital product? Let&apos;s turn it into something functional, beautiful and meaningful.</p>
            <a className="contact-email-link" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="contact-stage-actions contact-stage-reveal">
            <MagneticButton variant="primary" className="contact-primary-action" onClick={requestContactMenu}>Let&apos;s Talk <ArrowUpRight size={18} aria-hidden="true" /></MagneticButton>
            <MagneticButton href={profile.cv} target="_blank" rel="noopener noreferrer" className="contact-secondary-action">View my CV <ArrowUpRight size={18} aria-hidden="true" /></MagneticButton>
          </div>
        </div>
      </div>
      <details className="container-width contact-brief">
        <summary><span>Have the details ready?</span><strong>Write a project brief <ArrowUpRight size={18} aria-hidden="true" /></strong></summary>
        <div className="contact-brief-body"><p>Your message opens as an email draft, ready for you to review and send.</p><ContactForm /></div>
      </details>
      <Footer />
    </div>
  </section>;
}
