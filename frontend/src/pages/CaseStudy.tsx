import { ArrowLeft, ArrowUpRight, Expand, X } from 'lucide-react';
import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MaskReveal, StaggerReveal } from '../components/animations/Reveal';
import { IndexLabel } from '../components/layout/Editorial';
import { projects } from '../data/projects';
import { ProjectLinks, ProjectTags } from '../features/projects/ProjectShowcase';
import { ProjectVisual } from '../features/projects/ProjectVisual';
import type { Project } from '../types/portfolio';
import { NotFound } from './NotFound';

function ProjectCover({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  return <>
    <MaskReveal>
      <figure className="studio-case-figure">
        <div className="studio-case-image"><ProjectVisual project={project} priority /></div>
        <figcaption>
          <span>{project.image ? 'Original project screenshot' : 'Interface concept'}</span>
          <button ref={opener} type="button" className="studio-text-link" onClick={() => dialog.current?.showModal()}><Expand size={16} aria-hidden="true" /> View full image</button>
        </figcaption>
      </figure>
    </MaskReveal>
    <dialog ref={dialog} className="studio-image-dialog" aria-labelledby="image-dialog-title"
      onClose={() => opener.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div>
        <header><h2 id="image-dialog-title">{project.title} {project.image ? 'screenshot' : 'concept'}</h2>
          <button type="button" aria-label="Close image" onClick={() => dialog.current?.close()}><X size={22} /></button>
        </header>
        <ProjectVisual project={project} />
      </div>
    </dialog>
  </>;
}

export default function CaseStudy() {
  const { slug } = useParams();
  const position = projects.findIndex((project) => project.slug === slug);
  if (position < 0) return <NotFound project />;
  const project = projects[position];
  const next = projects[(position + 1) % projects.length];

  return <article className="container-width studio-page studio-case" key={project.slug}>
    <Link className="studio-text-link studio-case-back" to="/projects"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
    <header className="studio-case-heading">
      <IndexLabel>{project.categoryLabel ?? project.category} / {project.status}</IndexLabel>
      <h1>{project.title}<span className="studio-accent">.</span></h1>
      <p className="studio-lead">{project.summary}</p>
      <div className="studio-case-meta"><ProjectTags tags={project.stack} /><div className="studio-project-links"><ProjectLinks project={project} /></div></div>
    </header>
    <ProjectCover project={project} />
    <StaggerReveal className="studio-case-grid">
      <section><h2>Overview</h2><p>{project.overview}</p></section>
      <section><h2>The problem</h2><p>{project.problem}</p></section>
      <section><h2>The approach</h2><p>{project.solution}</p></section>
      <section>
        <h2>{project.status === 'Design Exploration' ? 'What exists today' : 'Main features'}</h2>
        <ul>{project.implemented.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      {project.planned && <section><h2>Planned features</h2><ul>{project.planned.map((item) => <li key={item}>{item}</li>)}</ul></section>}
      <section><h2>Development process</h2><p>{project.role}</p><p>{project.challenge}</p></section>
      <section><h2>What I learned</h2><p>{project.takeaway}</p></section>
    </StaggerReveal>
    <Link className="studio-case-next" to={'/projects/' + next.slug}>
      <div><IndexLabel>Next project</IndexLabel><span>{next.title}</span></div><ArrowUpRight size={34} aria-hidden="true" />
    </Link>
  </article>;
}
