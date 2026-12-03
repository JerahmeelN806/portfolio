import { ExternalLink, Github, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { ProjectVisual } from './ProjectVisual';
import type { Project } from '../../types/portfolio';

export default function ProjectDetailOverlay({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const priorFocus = document.activeElement as HTMLElement | null;
    const scroll = window.scrollY;
    const prior = { position: document.body.style.position, top: document.body.style.top, width: document.body.style.width };
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scroll}px`;
    document.body.style.width = '100%';
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return; }
      if (event.key !== 'Tab') return;
      const focusable = [...(dialog.current?.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])') ?? [])];
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.position = prior.position;
      document.body.style.top = prior.top;
      document.body.style.width = prior.width;
      window.scrollTo(0, scroll);
      priorFocus?.focus({ preventScroll: true });
    };
  }, [onClose]);
  return <motion.div className="detail-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .28 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.div ref={dialog} className="project-detail" role="dialog" aria-modal="true" aria-labelledby="detail-title" initial={{ y: 55, opacity: .7 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: .5, ease: [0.22, 1, 0.36, 1] }}>
      <div className="detail-bar"><span>Websy / Project study</span><button ref={closeButton} type="button" onClick={onClose} aria-label="Close project details"><X size={23} /></button></div>
      <div className="detail-inner"><header><span className="section-label">{project.category} / {project.status}</span><h2 id="detail-title">{project.title}<span>.</span></h2><p>{project.summary}</p></header>
        <motion.div layoutId={`project-image-${project.slug}`} className="detail-visual"><ProjectVisual project={project} priority /></motion.div>
        <div className="detail-visual-caption">{project.image ? 'Original project screenshot' : 'Interface concept'}<span>{project.stack.join(' / ')}</span></div>
        <div className="detail-story"><section><h3>Overview</h3><p>{project.overview}</p></section><section><h3>My role</h3><p>{project.role}</p></section><section><h3>The problem</h3><p>{project.problem}</p></section><section><h3>The approach</h3><p>{project.solution}</p></section><section><h3>Implemented</h3><ul>{project.implemented.map((item) => <li key={item}>{item}</li>)}</ul></section>{project.planned && <section><h3>Planned</h3><ul>{project.planned.map((item) => <li key={item}>{item}</li>)}</ul></section>}<section><h3>Technical challenge</h3><p>{project.challenge}</p></section><section><h3>What I learned</h3><p>{project.takeaway}</p></section></div>
        {(project.repositoryUrl || project.liveUrl) && <div className="detail-links">{project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>}{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={18} /> Live website</a>}</div>}
      </div>
    </motion.div>
  </motion.div>;
}
