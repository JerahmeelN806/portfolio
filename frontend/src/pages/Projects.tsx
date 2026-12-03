import { BriefcaseBusiness } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PageHeading } from '../components/ui/Primitives';
import { ProjectGallery } from '../features/projects/ProjectShowcase';
import { portfolioService } from '../services/portfolio';
import type { Project } from '../types/portfolio';

export default function Projects() {
  const [projects, setProjects] = useState<readonly Project[]>();
  useEffect(() => {
    let current = true;
    void portfolioService.listProjects().then((items) => { if (current) setProjects(items); });
    return () => { current = false; };
  }, []);
  return (
    <section className="container-width page-section projects-page">
      <PageHeading label="Selected work" icon={BriefcaseBusiness} lines={['A collection of', 'working ideas.']} accent={1}
        description="From product concepts to responsive interfaces, each project captures a different problem and approach." />
      {projects ? <ProjectGallery projects={projects} /> : <p role="status">Loading projects…</p>}
    </section>
  );
}
