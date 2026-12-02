import { MagneticButton } from '../components/ui/Primitives';

export function NotFound({ project = false }: { project?: boolean }) {
  return (
    <section className="container-width page-section not-found">
      <h1>{project ? 'Project not found' : 'Page not found'}</h1>
      <p>Explore the projects or head back home.</p>
      <MagneticButton to={project ? '/projects' : '/'}>{project ? 'All projects' : 'Back to home'}</MagneticButton>
    </section>
  );
}
