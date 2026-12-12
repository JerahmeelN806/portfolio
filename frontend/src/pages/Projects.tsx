import { PageIntro } from '../components/layout/Editorial';
import { projects } from '../data/projects';
import { ProjectGallery } from '../features/projects/ProjectShowcase';

export default function Projects() {
  return <section className="container-width studio-page" aria-label="All projects">
    <PageIntro label="WEB DEVELOPMENT / PROJECT INDEX" lines={['All projects.']}
      description="Browse working applications and interface explorations, with the approach and status of each project." />
    <ProjectGallery projects={projects} />
  </section>;
}
