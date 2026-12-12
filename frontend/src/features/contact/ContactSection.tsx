import { ArrowUpRight, Mail } from 'lucide-react';
import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { gsap } from '../../components/animations/platform';
import { useAnimation } from '../../components/animations/preferences';
import { Footer } from '../../components/layout/Footer';
import { MagneticButton } from '../../components/ui/Primitives';
import { contactDetails, publicEmail, requestContactMenu } from '../../data/contact';
import { packages } from '../../data/studio';
const ContactForm = lazy(() => import('./ContactForm').then(({ ContactForm }) => ({ default: ContactForm })));

export function ContactSection() {
  const stage = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();
  const [params] = useSearchParams();
  const quote = packages.find((item) => item.id === params.get('quote'));
  const [briefOpened, setBriefOpened] = useState(false);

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
            <p>Have an idea for a website, web application or digital product? Let&apos;s discuss how we can bring it to life.</p>
            {publicEmail && <a className="contact-email-link" href={publicEmail.href}><Mail size={17} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </div>
          <div className="contact-stage-actions contact-stage-reveal">
            <MagneticButton variant="primary" className="contact-primary-action" onClick={requestContactMenu}>Let&apos;s Talk <ArrowUpRight size={18} aria-hidden="true" /></MagneticButton>
            <MagneticButton href={contactDetails.cv} target="_blank" rel="noopener noreferrer" className="contact-secondary-action">View my CV <ArrowUpRight size={18} aria-hidden="true" /></MagneticButton>
          </div>
        </div>
      </div>
      {publicEmail && <details id="project-brief" className="container-width contact-brief" open={quote ? true : undefined}
        onToggle={(event) => { if (event.currentTarget.open) setBriefOpened(true); }}>
        <summary><span>{quote ? quote.title : 'Have the details ready?'}</span><strong>{quote ? 'Request a quote' : 'Write a project brief'} <ArrowUpRight size={18} aria-hidden="true" /></strong></summary>
        <div className="contact-brief-body"><p>Your message opens as an email draft, ready for you to review and send.</p>
          {(quote || briefOpened) && <Suspense fallback={<p role="status">Loading project brief…</p>}>
            <ContactForm key={quote?.id ?? 'brief'} projectType={quote?.type} subject={quote ? 'Quote request: ' + quote.title : undefined} />
          </Suspense>}
        </div>
      </details>}
      <Footer />
    </div>
  </section>;
}
