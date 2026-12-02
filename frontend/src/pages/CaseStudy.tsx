import { ArrowLeft, ArrowUpRight, BookOpen, CodeXml, Expand, Lightbulb, ListChecks, Target, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { NotFound } from './NotFound';
import { MaskReveal, StaggerReveal } from '../components/animations/Reveal';
import { useAnimation } from '../components/animations/preferences';
import { Eyebrow, InteractiveCard, MagneticButton } from '../components/ui/Primitives';
import { projects } from '../data/projects';
import { ProjectTags } from '../features/projects/ProjectShowcase';
import { ProjectVisual } from '../features/projects/ProjectVisual';
import { portfolioService } from '../services/portfolio';
import type { Project } from '../types/portfolio';

function StudyContent({ project }: { project: Project }) {
  const imageDialog = useRef<HTMLDialogElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const { enabled } = useAnimation();
  const next = projects[(projects.findIndex(({ slug }) => slug === project.slug) + 1) % projects.length];
  useEffect(() => {
    document.title = `Websy — ${project.title}`;
  }, [project.title]);

  return (
    <article className="container-width page-section case-study">
      <MagneticButton to="/projects"><ArrowLeft size={16} /> All projects</MagneticButton>
      <header className="case-heading">
        <div><Eyebrow icon={BookOpen}>{project.status}</Eyebrow><h1>{project.title}<span>.</span></h1><p>{project.summary}</p></div>
        <ProjectTags tags={project.stack} />
      </header>
      <MaskReveal>
        <figure className="case-figure" style={{ borderColor: `color-mix(in srgb, ${project.accent}, transparent 42%)` }}>
          <div className="case-visual"><ProjectVisual project={project} priority /></div>
          <figcaption><span>{project.image ? 'Original project screenshot' : 'Interface concept'}</span>
            <button ref={openButton} className="button button--secondary" onClick={() => imageDialog.current?.showModal()}>
              <Expand size={15} /> View full image
            </button>
          </figcaption>
        </figure>
      </MaskReveal>
      <dialog ref={imageDialog} className="image-dialog" aria-labelledby="image-dialog-title"
        onClose={() => openButton.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) imageDialog.current?.close(); }}>
        <motion.div initial={enabled ? { scale: 0.98 } : false} animate={{ scale: 1 }} className="image-dialog-content">
          <header><h2 id="image-dialog-title">{project.title} {project.image ? 'screenshot' : 'concept'}</h2>
            <button type="button" className="button button--icon" aria-label="Close image" onClick={() => imageDialog.current?.close()}><X size={20} /></button>
          </header>
          <ProjectVisual project={project} />
        </motion.div>
      </dialog>
      <StaggerReveal className="case-grid">
        <InteractiveCard className="case-block"><BookOpen /><h2>Overview</h2><p>{project.overview}</p></InteractiveCard>
        <InteractiveCard className="case-block"><CodeXml /><h2>My role</h2><p>{project.role}</p></InteractiveCard>
        <InteractiveCard className="case-block"><Target /><h2>The problem</h2><p>{project.problem}</p></InteractiveCard>
        <InteractiveCard className="case-block"><Lightbulb /><h2>The approach</h2><p>{project.solution}</p></InteractiveCard>
        <InteractiveCard className="case-block"><ListChecks /><h2>{project.image ? 'What’s shown' : 'What exists today'}</h2><ul>{project.implemented.map((feature) => <li key={feature}>{feature}</li>)}</ul></InteractiveCard>
        {project.planned && <InteractiveCard className="case-block"><ListChecks /><h2>Planned features</h2><ul>{project.planned.map((feature) => <li key={feature}>{feature}</li>)}</ul></InteractiveCard>}
        <InteractiveCard className="case-block"><CodeXml /><h2>Technical challenge</h2><p>{project.challenge}</p></InteractiveCard>
        <InteractiveCard className="case-block"><Lightbulb /><h2>Lesson learned</h2><p>{project.takeaway}</p></InteractiveCard>
      </StaggerReveal>
      <div className="case-next"><div><small>Next project</small><h2>{next.title}</h2></div>
        <MagneticButton variant="primary" to={`/projects/${next.slug}`}>View case study <ArrowUpRight size={17} /></MagneticButton>
      </div>
    </article>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const [result, setResult] = useState<{ slug: string | undefined; project: Project | undefined }>();
  useEffect(() => {
    let current = true;
    void portfolioService.getProject(slug ?? '').then((project) => { if (current) setResult({ slug, project }); });
    return () => { current = false; };
  }, [slug]);
  if (!result || result.slug !== slug) return <div role="status" className="route-loading container-width">Loading case study…</div>;
  return result.project ? <StudyContent project={result.project} /> : <NotFound project />;
}
