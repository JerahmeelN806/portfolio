import { ArrowDown, ArrowDownRight, ArrowUpRight, Plus } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import portrait from '../assets/portrait.webp';
import { gsap } from '../components/animations/platform';
import { useAnimation } from '../components/animations/preferences';
import { StaggerReveal } from '../components/animations/Reveal';
import { ServiceArtwork } from '../components/effects/ServiceArtwork';
import { SkillsMarquee } from '../components/effects/SkillsMarquee';
import { IndexLabel, JourneyRows } from '../components/layout/Editorial';
import { MagneticButton } from '../components/ui/Primitives';
import { profile, technologyGroups } from '../data/profile';
import { projects } from '../data/projects';
import { services } from '../data/studio';
import { ProjectGrid, ProjectRail } from '../features/projects/ProjectShowcase';

const stats = [
  { label: 'Projects', value: projects.length },
  { label: 'Live demos', value: projects.filter(({ liveUrl }) => liveUrl).length },
  { label: 'Technologies', value: new Set(technologyGroups.flatMap(({ technologies }) => technologies.map(({ name }) => name))).size },
];

function Hero() {
  const hero = useRef<HTMLElement>(null);
  const { enabled } = useAnimation();

  useLayoutEffect(() => {
    if (!enabled || !hero.current) return;
    const mm = gsap.matchMedia();
    const entrance = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity,clipPath' } })
        .from('.studio-name-line > span', { yPercent: 110, duration: .88, stagger: .095 })
        .from('.studio-hero-visual', { opacity: .4, clipPath: 'inset(9% 0 14% 0 round 6px)', duration: 1.05 }, '-=.77')
        .from('.studio-hero-reveal', { y: 16, opacity: 0, duration: .59, stagger: .08 }, '-=.64');
      mm.add('(min-width: 901px) and (pointer: fine)', () => {
        gsap.to('.studio-portrait-image', {
          yPercent: 4, ease: 'none',
          scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: .7 },
        });
      });
    }, hero);
    return () => { mm.revert(); entrance.revert(); };
  }, [enabled]);

  return <section id="home" ref={hero} className="studio-hero" aria-labelledby="hero-title">
    <div className="container-width studio-hero-grid">
      <div className="studio-hero-copy">
        <div className="studio-hero-reveal"><IndexLabel>{profile.role}</IndexLabel></div>
        <h1 id="hero-title" className="studio-name" aria-label={profile.name}>
          <span className="studio-name-line" aria-hidden="true"><span>Jerahmeel</span></span>
          <span className="studio-name-line" aria-hidden="true"><span>Njoku<span className="studio-accent">.</span></span></span>
        </h1>
        <p className="studio-hero-intro studio-hero-reveal">{profile.introduction}</p>
        <div className="studio-actions studio-hero-reveal">
          <MagneticButton href="#projects" variant="primary" className="studio-button">See my work <ArrowDownRight size={16} aria-hidden="true" /></MagneticButton>
          <MagneticButton href={profile.cv} target="_blank" rel="noopener noreferrer" className="studio-button">View my CV <ArrowUpRight size={16} aria-hidden="true" /></MagneticButton>
        </div>
      </div>
      <div className="studio-hero-visual">
        <div className="studio-portrait-frame">
          <span className="studio-portrait-orbit" aria-hidden="true" />
          <Plus className="studio-portrait-cross" size={30} strokeWidth={1} aria-hidden="true" />
          <img className="studio-portrait-image" src={portrait} width={950} height={1176} alt="Jerahmeel Njoku wearing a grey hoodie" fetchPriority="high" decoding="async" />
          <span className="studio-portrait-caption" aria-hidden="true">WEBSY / PORTRAIT</span>
        </div>
      </div>
      <div className="studio-hero-bottom studio-hero-reveal">
        <a className="studio-scroll-link" href="#showcase">Explore the portfolio <ArrowDown size={16} aria-hidden="true" /></a>
        <dl className="studio-stats">
          {stats.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{String(value).padStart(2, '0')}</dd></div>)}
        </dl>
      </div>
    </div>
  </section>;
}

function SelectedWork() {
  return <section id="projects" className="studio-section studio-work" aria-labelledby="projects-title">
    <div className="container-width">
      <div className="studio-section-heading">
        <IndexLabel>01 / SELECTED WORK</IndexLabel>
        <h2 id="projects-title">Selected<br />work<span className="studio-accent">.</span></h2>
        <p className="studio-lead">Interfaces, applications, and the engineering decisions behind them.</p>
      </div>
      <div id="project-list"><ProjectGrid projects={projects} staggered /></div>
      <div className="studio-section-end">
        <MagneticButton to="/projects" className="studio-button">See all projects <ArrowUpRight size={17} aria-hidden="true" /></MagneticButton>
      </div>
    </div>
  </section>;
}

function Services() {
  return <section id="services" className="studio-section studio-services" aria-labelledby="services-title">
    <div className="container-width">
      <div className="studio-section-heading">
        <IndexLabel>02 / SERVICES</IndexLabel>
        <h2 id="services-title">What I can<br />build<span className="studio-accent">.</span></h2>
      </div>
      <StaggerReveal className="studio-service-list">
        {services.map(({ title, art, description }, index) => <details className="studio-service-row" open={index === 0} key={title}>
          <summary>
            <span className="studio-service-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="studio-service-title">{title}</span>
            <span className="studio-service-toggle"><Plus size={21} strokeWidth={1.5} aria-hidden="true" /></span>
          </summary>
          <div className="studio-service-content"><p>{description}</p><ServiceArtwork kind={art} /></div>
        </details>)}
      </StaggerReveal>
      <div className="studio-service-end">
        <p>Choose a starting point for your next website or application.</p>
        <MagneticButton to="/packages" className="studio-button">Explore packages <ArrowUpRight size={17} aria-hidden="true" /></MagneticButton>
      </div>
    </div>
  </section>;
}

function Experience() {
  return <section id="milestones" className="studio-section studio-experience" aria-labelledby="experience-title">
    <div className="container-width">
      <div className="studio-section-heading">
        <IndexLabel>03 / EXPERIENCE</IndexLabel>
        <h2 id="experience-title">The development<br />journey<span className="studio-accent">.</span></h2>
        <p className="studio-lead">Project experience from learning the web foundations to building full-stack applications.</p>
      </div>
      <JourneyRows />
      <div id="about" className="studio-service-end">
        <p>I’m an entry-level full-stack developer building practical, responsive digital products.</p>
        <div className="studio-actions">
          <MagneticButton to="/about" className="studio-button">About me <ArrowUpRight size={17} aria-hidden="true" /></MagneticButton>
          <a href={profile.cv} className="studio-text-link" download>Download CV <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>;
}

function Notes() {
  return <section id="notes" className="container-width studio-notes" aria-labelledby="notes-title">
    <details>
      <summary><span id="notes-title">Engineering notes</span><Plus size={20} aria-hidden="true" /></summary>
      <ul>
        <li><Link to="/projects/fixflow">Building FixFlow: From Idea to Architecture</Link><span>Draft idea</span></li>
        <li>My Full-Stack Development Workflow<span>Draft idea</span></li>
        <li>Making React Animations Perform Better<span>Draft idea</span></li>
      </ul>
    </details>
  </section>;
}

export default function Home() {
  return <>
    <Hero />
    <ProjectRail projects={projects} />
    <SelectedWork />
    <Services />
    <Experience />
    <SkillsMarquee />
    <Notes />
  </>;
}
