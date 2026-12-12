import { ArrowUpRight, Check } from 'lucide-react';
import { StaggerReveal } from '../components/animations/Reveal';
import { PageIntro } from '../components/layout/Editorial';
import { MagneticButton } from '../components/ui/Primitives';
import { publicEmail, requestContactMenu } from '../data/contact';
import { packages } from '../data/studio';

export default function Packages() {
  return <section className="container-width studio-page" aria-label="Development packages">
    <PageIntro label="WEBSITE & APPLICATION DEVELOPMENT" lines={['Development', 'packages.']}
      description="Pick a starting point for your build. We’ll agree on deliverables and scope before preparing a quote." />
    <StaggerReveal className="studio-package-grid">
      {packages.map((item, index) => <article className="studio-package" key={item.id}>
        <p className="studio-index"><span>{String(index + 1).padStart(2, '0')}</span> / {item.scope}</p>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <ul>{item.deliverables.map((deliverable) => <li key={deliverable}><Check size={17} aria-hidden="true" />{deliverable}</li>)}</ul>
        {publicEmail
          ? <MagneticButton to={'/packages?quote=' + item.id + '#project-brief'} className="studio-button">Request a quote <ArrowUpRight size={17} aria-hidden="true" /></MagneticButton>
          : <MagneticButton onClick={requestContactMenu} className="studio-button">Request a quote <ArrowUpRight size={17} aria-hidden="true" /></MagneticButton>}
      </article>)}
    </StaggerReveal>
  </section>;
}
