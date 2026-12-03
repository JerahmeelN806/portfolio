import { ArrowDown, ArrowUpRight, Download, Github, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../components/animations/platform';
import { useAnimation } from '../components/animations/preferences';
import { MaskReveal, StaggerReveal } from '../components/animations/Reveal';
import { ServiceArtwork } from '../components/effects/ServiceArtwork';
import { Footer } from '../components/layout/Footer';
import { Sculpture } from '../components/three/Sculpture';
import { TechIcon } from '../components/ui/Primitives';
import { profile, technologyGroups } from '../data/profile';
import { projects } from '../data/projects';
import { ContactForm } from '../features/contact/ContactForm';
import { ProjectVisual } from '../features/projects/ProjectVisual';
import type { Project } from '../types/portfolio';

const ProjectDetailOverlay = lazy(() => import('../features/projects/ProjectDetailOverlay'));
const portraitAssets = import.meta.glob('../assets/portrait.{webp,png,jpg,jpeg}', { eager: true, query: '?url', import: 'default' });
const portraitSrc = Object.values(portraitAssets)[0] as string | undefined;

const services = [
  { kind: 'hex', title: 'Frontend Development.', copy: 'Responsive, accessible interfaces with purposeful interactions and clear visual systems.' },
  { kind: 'arches', title: 'Backend Development.', copy: 'APIs, data models and dependable server-side logic for applications that need to grow.' },
  { kind: 'rings', title: 'Full-Stack Applications.', copy: 'Connecting the experience people see to the systems that make it work.' },
  { kind: 'ribbon', title: 'Creative Web Experiences.', copy: 'Motion and interaction that give digital products character without slowing them down.' },
] as const;

const milestones = [
  ['Frontend foundations', 'Built responsive interfaces with HTML, CSS and JavaScript.', 'Practiced'],
  ['React and TypeScript', 'Developing component-based applications with typed workflows.', 'Active practice'],
  ['Independent projects', 'Built and refined applications and interface explorations.', 'Ongoing'],
  ['Full-stack development', 'Connecting frontend work to APIs and database design.', 'In progress'],
  ['FixFlow', 'Developing a service operations concept and its architecture.', 'Currently building'],
] as const;

const noteIdeas = [
  { title: 'Building FixFlow: From Idea to Architecture', category: 'Product engineering', visual: '01', summary: 'A future note on turning an operations problem into a workable data model.' },
  { title: 'My Full-Stack Development Workflow', category: 'Process', visual: '02', summary: 'A planned walkthrough of how I approach interfaces, APIs and iteration.' },
  { title: 'Making React Animations Perform Better', category: 'Motion', visual: '03', summary: 'A draft idea about measuring motion and keeping the main thread responsive.' },
] as const;

function SectionLabel({ children }: { children: React.ReactNode }) { return <span className="section-label">{children}</span>; }

function Hero() {
  const hero = useRef<HTMLElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  const { enabled } = useAnimation();
  const [photoReady, setPhotoReady] = useState(false);
  useLayoutEffect(() => {
    if (!enabled || !hero.current) return;
    const context = gsap.context(() => {
      const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
      entrance.from('.hero-backdrop', { clipPath: 'inset(0 0 100% 0)', duration: 1.05 })
        .from('.hero-portrait', { scale: 1.08, opacity: 0, duration: 1.1 }, '-=.7')
        .from('.hero-kicker, .hero-title-line, .hero-intro, .hero-actions, .hero-scroll', { y: 38, opacity: 0, stagger: .105, duration: .82 }, '-=.6');
      gsap.to('.hero-portrait', { yPercent: 8, scale: 1.045, ease: 'none', scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: .55 } });
      gsap.to('.hero-copy-block', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: .55 } });
    }, hero);
    return () => context.revert();
  }, [enabled]);
  const move = (event: React.PointerEvent<HTMLElement>) => {
    if (!enabled || event.pointerType !== 'mouse' || !picture.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    picture.current.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width - .5) * 15}px`);
    picture.current.style.setProperty('--pointer-y', `${((event.clientY - bounds.top) / bounds.height - .5) * 12}px`);
  };
  return <section id="home" className="cinematic-hero" ref={hero} onPointerMove={move} aria-labelledby="hero-title">
    <div className="hero-backdrop" />
    <div className="hero-portrait" ref={picture}>
      <div className="portrait-placeholder" aria-hidden="true"><span>W</span><i /></div>
      {portraitSrc && <img className={photoReady ? 'is-ready' : ''} src={portraitSrc} alt="Portrait of Jerahmeel Njoku" onLoad={() => setPhotoReady(true)} fetchPriority="high" />}
    </div>
    <div className="hero-vignette" />
    <div className="container-width hero-layout">
      <div className="hero-copy-block">
        <span className="hero-kicker">Jerahmeel Njoku / Full-Stack Developer</span>
        <h1 id="hero-title"><span className="hero-title-line">Engineering</span>{' '}<span className="hero-title-line">Digital Experiences.</span></h1>
        <div className="hero-bottom-row"><div className="hero-actions"><a className="action action--light" href="#projects">View my work <ArrowUpRight size={17} /></a><a className="hero-cv" href={profile.cv} download><Download size={16} /> Download CV</a></div>
          <p className="hero-intro">I’m a full-stack developer building thoughtful, functional and reliable digital products.</p></div>
      </div>
      <a className="hero-scroll" href="#projects">Scroll to explore <ArrowDown size={17} /></a>
    </div>
  </section>;
}

function SelectedWork({ onSelect }: { onSelect: (project: Project) => void }) {
  return <section id="projects" className="section projects-section container-width" aria-labelledby="projects-title">
    <div className="section-heading-editorial"><SectionLabel>Selected work</SectionLabel><div><h2 id="projects-title">A Selection of<br />My Best Work.</h2><p>Real projects, evolving ideas and the details behind each build.</p></div><a className="small-action" href="#project-list">View all projects</a></div>
    <div id="project-list" className="project-sequence">{projects.map((project, index) => <MaskReveal key={project.slug} className="project-entry-wrap"><article className="project-entry" style={{ '--project-color': project.accent } as React.CSSProperties}>
      <motion.button layoutId={`project-image-${project.slug}`} type="button" className="project-preview" onClick={() => onSelect(project)} aria-label={`View ${project.title} project details`}>
        <ProjectVisual project={project} priority={index === 0} /><span className="preview-corner">View work <ArrowUpRight size={16} /></span>
      </motion.button>
      <div className="project-caption"><div><span className="project-category">{project.category} / {project.status}</span><h3>{project.title}</h3><p>{project.summary}</p></div><div className="project-caption-end"><span>{project.stack.slice(0, 3).join(' / ')}</span><button type="button" className="text-action" onClick={() => onSelect(project)}>View work <ArrowUpRight size={16} /></button></div></div>
    </article></MaskReveal>)}</div>
  </section>;
}

function Services() { return <section id="services" className="section services-section" aria-labelledby="services-title"><div className="container-width"><SectionLabel>What I do</SectionLabel><h2 id="services-title">Creative Solutions<br />That Work.</h2><StaggerReveal className="services-grid">{services.map(({ kind, title, copy }) => <article className="service-item" key={kind}><ServiceArtwork kind={kind} /><h3>{title}</h3><p>{copy}</p></article>)}</StaggerReveal></div></section>; }

function About() { return <section id="about" className="section about-section container-width" aria-labelledby="about-title"><div className="about-lead"><SectionLabel>About me</SectionLabel><div><h2 id="about-title">A developer who loves<br />building <em>useful things.</em></h2><p>I’m Jerahmeel Njoku, an entry-level full-stack developer focused on practical, responsive and reliable digital applications. I enjoy the space where clear design meets working code.</p><a href={profile.cv} className="text-action" download>Download CV <Download size={16} /></a></div></div><div className="about-detail"><p>Frontend engineering, backend development, full-stack applications, creative motion and continuous learning shape the way I work. I’m also exploring mobile application development.</p><div className="about-skill-list">{technologyGroups.map(({ title, technologies }) => <div key={title}><h3>{title}</h3><p>{technologies.map((tech) => tech.name).join(' · ')}</p></div>)}</div></div></section>; }

function Milestones() { return <section id="milestones" className="section milestones-section" aria-labelledby="milestones-title"><div className="container-width"><SectionLabel>The journey</SectionLabel><h2 id="milestones-title">Certifications &<br />Development Milestones.</h2><p className="section-intro">Progress is measured in what I can build, explain and improve.</p><StaggerReveal className="milestone-list">{milestones.map(([title, copy, status]) => <div className="milestone-row" key={title}><h3>{title}</h3><p>{copy}</p><span>{status}</span></div>)}</StaggerReveal></div></section>; }

function Philosophy() { return <section id="philosophy" className="section philosophy-section container-width" aria-labelledby="philosophy-title"><SectionLabel>Point of view</SectionLabel><h2 id="philosophy-title">How I Approach Development.</h2><div className="philosophy-layout"><div className="philosophy-art" aria-hidden="true"><Sculpture kind="hero" /></div><blockquote><p>“I believe great digital products should combine thoughtful design, reliable engineering and a meaningful user experience.”</p><footer>Jerahmeel Njoku <span>— Full-Stack Developer</span></footer></blockquote></div></section>; }

function Notes() { return <section id="notes" className="section notes-section container-width" aria-labelledby="notes-title"><div className="notes-head"><SectionLabel>In the notebook</SectionLabel><h2 id="notes-title">From My Desk:<br />Engineering Notes.</h2><p>Ideas in development. Articles will appear here once they are written and ready to share.</p></div><StaggerReveal className="notes-grid">{noteIdeas.map((note) => <article className="note-item" key={note.title}><div className="note-visual" aria-hidden="true"><span>{note.visual}</span><i /></div><span className="note-category">{note.category} / Draft idea</span><h3>{note.title}</h3><p>{note.summary}</p></article>)}</StaggerReveal></section>; }

function Technology() { const technologies = [...technologyGroups.flatMap((group) => group.technologies)].filter((tech) => ['React','TypeScript','JavaScript','Tailwind CSS','GSAP','Node.js','Express','PostgreSQL','GitHub'].includes(tech.name)); return <section id="technology" className="technology-section container-width" aria-labelledby="technology-title"><SectionLabel>Working with</SectionLabel><h2 id="technology-title">The tools behind the work.</h2><ul>{technologies.map((tech) => <li key={tech.name}><TechIcon tech={tech} /></li>)}<li className="technology-upcoming">Prisma <small>Planned</small></li></ul></section>; }

function Contact() { return <section id="contact" className="contact-section" aria-labelledby="contact-title"><div className="container-width"><SectionLabel>Start a conversation</SectionLabel><div className="contact-top"><div><h2 id="contact-title">Let’s Build Something<br /><em>Meaningful.</em></h2><p>Have an idea, opportunity or question? I’d like to hear about it.</p><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}</a><a href={profile.github}><Github size={17} />GitHub</a><a href={profile.cv} download>Download CV</a></div></div><ContactForm /></div></div><Footer /></section>; }

export default function Home() {
  const [selected, setSelected] = useState<Project | null>(null);
  useEffect(() => {
    if (!location.hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'auto' }));
    return () => cancelAnimationFrame(frame);
  }, []);
  return <>
    <Hero />
    <SelectedWork onSelect={setSelected} />
    <Services />
    <About />
    <Milestones />
    <Philosophy />
    <Notes />
    <Technology />
    <Contact />
    <AnimatePresence>{selected && <Suspense fallback={null}><ProjectDetailOverlay project={selected} onClose={() => setSelected(null)} /></Suspense>}</AnimatePresence>
  </>;
}
