import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MaskReveal } from '../../components/animations/Reveal';
import { useAnimation } from '../../components/animations/preferences';
import type { Project } from '../../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

export function ProjectTags({ tags }: { tags: readonly string[] }) {
  return <ul className="studio-tags" aria-label="Technologies">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>;
}

export function ProjectLinks({ project }: { project: Project }) {
  return <>
    {project.liveUrl && <a className="studio-text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live website <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
    {project.repositoryUrl && <a className="studio-text-link" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
  </>;
}

export function ProjectGrid({ projects, staggered = false }: { projects: readonly Project[]; staggered?: boolean }) {
  return <div className={'studio-project-grid' + (staggered ? ' studio-project-grid--staggered' : '')}>
    {projects.map((project, index) => <MaskReveal key={project.slug} className="studio-project-item">
      <article className="studio-project-card" aria-labelledby={'project-title-' + project.slug}>
        <Link to={'/projects/' + project.slug} className="studio-project-cover" aria-label={'View ' + project.title + ' case study'}>
          <ProjectVisual project={project} />
          <span className="studio-project-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span>
        </Link>
        <div className="studio-project-caption">
          <p className="studio-project-index"><span>{String(index + 1).padStart(2, '0')}</span> / {project.categoryLabel ?? project.category}</p>
          <h3 id={'project-title-' + project.slug}><Link to={'/projects/' + project.slug}>{project.title}</Link></h3>
          <p className="studio-project-description">{project.summary}</p>
          <ProjectTags tags={project.stack} />
          <div className="studio-project-bottom">
            <span className="studio-project-status">{project.status}</span>
            <div className="studio-project-links"><ProjectLinks project={project} /></div>
          </div>
        </div>
      </article>
    </MaskReveal>)}
  </div>;
}

const filters = ['All projects', 'Full-Stack', 'Frontend', 'In Progress'] as const;

export function ProjectGallery({ projects }: { projects: readonly Project[] }) {
  const [active, setActive] = useState<(typeof filters)[number]>('All projects');
  const visible = projects.filter((project) => active === 'All projects' || project.category === active || project.status === active);
  return <>
    <div className="studio-filters" role="group" aria-label="Filter projects">
      {filters.map((filter) => <button type="button" key={filter} onClick={() => setActive(filter)} aria-pressed={filter === active}>{filter}</button>)}
    </div>
    <p className="sr-only" aria-live="polite">{visible.length} {visible.length === 1 ? 'project' : 'projects'} shown</p>
    <ProjectGrid projects={visible} />
  </>;
}

export function ProjectRail({ projects }: { projects: readonly Project[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const { enabled } = useAnimation();
  const [position, setPosition] = useState({ progress: 0, atStart: true, atEnd: false });

  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    const measure = () => {
      const travel = Math.max(0, node.scrollWidth - node.clientWidth);
      setPosition({
        progress: travel ? node.scrollLeft / travel : 1,
        atStart: node.scrollLeft <= 2,
        atEnd: node.scrollLeft >= travel - 2,
      });
    };
    const resize = new ResizeObserver(measure);
    resize.observe(node);
    node.addEventListener('scroll', measure, { passive: true });
    measure();
    return () => { resize.disconnect(); node.removeEventListener('scroll', measure); };
  }, []);

  const step = (direction: number) => {
    const node = rail.current;
    const first = node?.firstElementChild;
    if (!node || !first) return;
    const gap = Number.parseFloat(getComputedStyle(node).columnGap) || 0;
    node.scrollBy({ left: direction * (first.getBoundingClientRect().width + gap), behavior: enabled ? 'smooth' : 'instant' });
  };
  const screenshots = projects.filter((project) => project.image);

  return <section id="showcase" className="studio-rail-section" aria-labelledby="showcase-title">
    <div className="container-width">
      <div className="studio-rail-header">
        <h2 id="showcase-title" className="studio-index">Project showcase</h2>
        <div className="studio-rail-controls">
          <button type="button" aria-label="Previous project previews" aria-controls="project-rail" disabled={position.atStart} onClick={() => step(-1)}><ArrowLeft size={17} /></button>
          <button type="button" aria-label="Next project previews" aria-controls="project-rail" disabled={position.atEnd} onClick={() => step(1)}><ArrowRight size={17} /></button>
        </div>
      </div>
      <ul ref={rail} id="project-rail" className="studio-rail" aria-label="Application screenshots">
        {screenshots.map((project) => <li key={project.slug}>
          <Link to={'/projects/' + project.slug} className="studio-rail-link">
            <div className="studio-rail-image"><ProjectVisual project={project} /></div>
            <span>{project.title}<ArrowUpRight size={16} aria-hidden="true" /></span>
          </Link>
        </li>)}
      </ul>
      <div className="studio-rail-progress" aria-hidden="true"><span style={{ width: (27 + Math.min(1, Math.max(0, position.progress)) * 73) + '%' }} /></div>
    </div>
  </section>;
}
