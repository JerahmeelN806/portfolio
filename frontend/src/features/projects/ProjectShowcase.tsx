import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../../components/animations/platform';
import { useAnimation } from '../../components/animations/preferences';
import { InteractiveCard } from '../../components/ui/Primitives';
import type { Project } from '../../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

export function ProjectTags({ tags }: { tags: readonly string[] }) {
  return <ul className="tags" aria-label="Technologies">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>;
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { enabled } = useAnimation();
  return (
    <motion.article layout={enabled} className={featured ? 'project-card project-card--featured' : 'project-card'}
      initial={enabled ? { opacity: 0, y: 12, scale: 0.98 } : false} animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={enabled ? { opacity: 0, scale: 0.97 } : undefined} transition={{ duration: enabled ? 0.27 : 0 }}>
      <InteractiveCard accent={project.accent} className="project-card-frame" tilt>
        <Link to={`/projects/${project.slug}`} className="project-link">
          <div className="project-image"><ProjectVisual project={project} priority={featured} /></div>
          <div className="project-details">
            <span className={`project-type${project.status === 'In Progress' ? ' project-type--progress' : ''}`}>
              {project.status === 'In Progress' ? project.status : project.category}
            </span>
            <h2>{project.title}<ArrowUpRight size={featured ? 25 : 18} aria-hidden="true" /></h2>
            <p>{project.summary}</p>
            <ProjectTags tags={project.stack.slice(0, featured ? 4 : 2)} />
          </div>
        </Link>
      </InteractiveCard>
    </motion.article>
  );
}

const filters = ['All Projects', 'Full-Stack', 'Frontend', 'In Progress'] as const;
type Filter = (typeof filters)[number];

export function ProjectGallery({ projects }: { projects: readonly Project[] }) {
  const [active, setActive] = useState<Filter>('All Projects');
  const { enabled } = useAnimation();
  const visible = projects.filter((project) => active === 'All Projects' || project.category === active || project.status === active);
  return (
    <LayoutGroup id="project-gallery">
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map((filter) => <button type="button" key={filter} aria-pressed={filter === active} onClick={() => setActive(filter)}>
          {filter === active && <motion.i layoutId={enabled ? 'active-project-filter' : undefined} transition={{ type: 'spring', damping: 27, stiffness: 380 }} />}
          <span>{filter}</span>
        </button>)}
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} {visible.length === 1 ? 'project' : 'projects'} shown</p>
      <div className="project-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => <ProjectCard key={project.slug} project={project} featured={project.slug === 'fixflow'} />)}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}

export function ProjectShowcase({ projects }: { projects: readonly Project[] }) {
  const scope = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { enabled } = useAnimation();

  useLayoutEffect(() => {
    const node = scope.current;
    const progressBar = bar.current;
    if (!enabled || !node || !progressBar || projects.length === 0) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (min-height: 660px) and (pointer: fine)', () => {
      const trigger = ScrollTrigger.create({
        trigger: node, start: 'top top+=112', end: () => `+=${(projects.length - 1) * 300}`,
        pin: true, onUpdate: (self) => {
          setActive(Math.min(projects.length - 1, Math.floor(self.progress * projects.length)));
          progressBar.style.transform = `scaleX(${self.progress})`;
        },
      });
      return () => { trigger.kill(); setActive(0); progressBar.style.removeProperty('transform'); };
    });
    return () => mm.revert();
  }, [enabled, projects.length]);

  const selected = projects[active];
  if (!selected) return null;
  return (
    <div ref={scope} className="showcase" style={{ '--project-accent': selected.accent } as CSSProperties}>
      <div className="showcase-interactive">
        <div className="showcase-top"><span>Selected projects</span><span>{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span></div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={selected.slug} initial={{ clipPath: 'inset(12% 0 16% 0)', opacity: 0.4 }} animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            exit={{ clipPath: 'inset(9% 0 14% 0)', opacity: 0.45 }} transition={{ duration: 0.25 }}>
            <ProjectCard project={selected} featured />
          </motion.div>
        </AnimatePresence>
        <div className="showcase-progress" aria-hidden="true"><div ref={bar} /></div>
      </div>
      <div className="showcase-static project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} featured={project.slug === 'fixflow'} />)}</div>
    </div>
  );
}
