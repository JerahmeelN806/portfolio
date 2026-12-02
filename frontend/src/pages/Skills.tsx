import { CodeXml, Smartphone } from 'lucide-react';
import { StaggerReveal } from '../components/animations/Reveal';
import { Sculpture } from '../components/three/Sculpture';
import { InteractiveCard, PageHeading, TechIcon } from '../components/ui/Primitives';
import { learningTopics, technologyGroups } from '../data/profile';

export default function Skills() {
  return (
    <section className="container-width page-section skills-page">
      <PageHeading label="My Skills" icon={CodeXml} lines={['Technologies I use', 'to build, ship, and learn.']} accent={1}
        description="The tools I use to build web applications and the areas I’m exploring next." />
      <StaggerReveal className="skills-groups">
        {technologyGroups.map(({ title, description, icon: Icon, technologies }) => (
          <InteractiveCard className="skill-category" key={title}>
            <div className="skill-heading"><Icon /><div><h2>{title}</h2><p>{description}</p></div></div>
            <ul>{technologies.map((tech) => <li key={tech.name}><TechIcon tech={tech} /></li>)}</ul>
          </InteractiveCard>
        ))}
      </StaggerReveal>
      <InteractiveCard className="learning-card">
        <div className="learning-lead"><Smartphone /><div><h2>Currently Learning</h2><p>Going deeper into how applications are designed and built.</p>
          <ul className="tags">{learningTopics.map(({ name, icon: Icon }) => <li key={name}><Icon size={13} />{name}</li>)}</ul>
        </div></div>
        <Sculpture kind="glass" compact />
      </InteractiveCard>
    </section>
  );
}
