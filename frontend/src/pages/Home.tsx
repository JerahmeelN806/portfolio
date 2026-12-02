import { ArrowDown, ArrowUpRight, Download, Github, Layers3, Mouse, Zap } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../components/animations/platform';
import { useAnimation } from '../components/animations/preferences';
import { TextReveal } from '../components/animations/Reveal';
import { WaveLines } from '../components/effects/Atmosphere';
import { Sculpture } from '../components/three/Sculpture';
import { MagneticButton, TechIcon } from '../components/ui/Primitives';
import { focusAreas, homeTechnologies, profile } from '../data/profile';
import { projects } from '../data/projects';
import { ProjectShowcase } from '../features/projects/ProjectShowcase';

function TechnologyMarquee() {
  return <div className="marquee glass" tabIndex={0} aria-label="Technology showcase">
    <div className="marquee-track">
      {[false, true].map((duplicate) => <ul key={String(duplicate)} aria-hidden={duplicate ? true : undefined}>
        {homeTechnologies.map((tech) => <li key={tech.name}><TechIcon tech={tech} /></li>)}
      </ul>)}
    </div>
  </div>;
}

export default function Home() {
  const hero = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();

  useLayoutEffect(() => {
    if (!enabled || !hero.current) return;
    const context = gsap.context(() => {
      gsap.from('[data-hero-enter]', { y: 19, opacity: 0, delay: 0.33, duration: 0.7, stagger: 0.12, ease: 'power3.out', clearProps: 'transform,opacity' });
      gsap.from('[data-hero-art]', { scale: 0.9, y: 24, opacity: 0, duration: 1.15, ease: 'power3.out', clearProps: 'transform,opacity' });
      const media = gsap.matchMedia();
      media.add('(min-width: 900px)', () => {
        gsap.to('[data-hero-parallax]', { yPercent: 13, rotation: -3,
          scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: 1 } });
      });
      return () => media.revert();
    }, hero);
    return () => context.revert();
  }, [enabled]);

  return (
    <>
      <section className="home-hero page-section container-width" ref={hero} aria-labelledby="home-heading">
        <div className="home-main">
          <div className="hero-copy" id="home-heading">
            <div data-hero-enter><span className="availability"><i />Available for opportunities</span></div>
            <TextReveal lines={['I build digital', 'experiences that', 'work beautifully.']} accent={2} underline />
            <p data-hero-enter>I’m a full-stack developer focused on turning ideas and UI/UX designs into functional, responsive, and reliable web applications.</p>
            <div className="button-row" data-hero-enter>
              <MagneticButton variant="primary" to="/projects">View My Work <ArrowUpRight size={18} /></MagneticButton>
              <MagneticButton href={profile.cv} download><Download size={17} /> Download CV</MagneticButton>
              <MagneticButton variant="icon" href={profile.github} label="Jerahmeel on GitHub"><Github size={21} /></MagneticButton>
            </div>
          </div>
          <div className="hero-art" data-hero-art>
            <div className="hero-art-stage" data-hero-parallax>
              <span className="hero-orbit" aria-hidden="true" />
              <div className="hero-laptop-wrap">
                <img src="/hero-laptop.webp" width={1154} height={1013} alt="A floating laptop with a code editor and a glowing blue code tile" fetchPriority="high" />
              </div>
              <Sculpture kind="hero" />
            </div>
            <WaveLines className="hero-art-wave" />
          </div>
        </div>
        <div className="hero-facts">
          <div className="hero-fact"><Layers3 /><span><strong>{projects.length}</strong><small>Selected projects</small></span></div>
          {focusAreas.map(({ title, description, icon: Icon }) => (
            <div className="hero-fact" key={title}><Icon /><span><strong>{title}</strong><small>{description}</small></span></div>
          ))}
          <div className="fixflow-float"><MagneticButton className="hero-fixflow" to="/projects/fixflow"><Zap size={22} />
            <span><small><i /> Currently building</small><strong>FixFlow</strong></span><ArrowUpRight size={16} />
          </MagneticButton></div>
        </div>
        <TechnologyMarquee />
        <a className="scroll-cue" href="#selected-work"><span><Mouse size={16} /> Scroll to explore</span><ArrowDown size={17} /></a>
      </section>
      <section id="selected-work" className="container-width home-work" aria-labelledby="selected-work-heading">
        <div className="home-work-heading"><div><span className="eyebrow">My work</span><h2 id="selected-work-heading">Selected <em>projects.</em></h2></div>
          <MagneticButton to="/projects">All Projects <ArrowUpRight size={17} /></MagneticButton></div>
        <ProjectShowcase projects={projects.slice(0, 3)} />
      </section>
    </>
  );
}
