import { ArrowDown } from 'lucide-react';
import portrait from '../assets/portrait.webp';
import { StaggerReveal } from '../components/animations/Reveal';
import { IndexLabel, JourneyRows, PageIntro } from '../components/layout/Editorial';
import { MagneticButton } from '../components/ui/Primitives';
import { learningTopics, profile, technologyGroups } from '../data/profile';

export default function About() {
  return <article className="container-width studio-page studio-about-page">
    <div className="studio-about-lead">
      <PageIntro label="ABOUT / WEBSY" lines={['Hi, I’m', 'Jerahmeel.']}
        description={profile.introduction}>
        <MagneticButton href={profile.cv} download className="studio-button">Download CV <ArrowDown size={17} aria-hidden="true" /></MagneticButton>
      </PageIntro>
      <figure className="studio-about-portrait">
        <img src={portrait} width={950} height={1176} alt="Jerahmeel Njoku wearing a grey hoodie" fetchPriority="high" decoding="async" />
      </figure>
    </div>
    <section id="philosophy" className="studio-page-block" aria-labelledby="philosophy-title">
      <IndexLabel>DEVELOPMENT APPROACH</IndexLabel>
      <h2 id="philosophy-title">How I approach development.</h2>
      <p className="studio-lead">I believe great digital products should combine thoughtful design, reliable engineering and a meaningful user experience.</p>
    </section>
    <section className="studio-page-block" aria-labelledby="journey-title">
      <IndexLabel>DEVELOPMENT JOURNEY</IndexLabel>
      <h2 id="journey-title">Learning by building.</h2>
      <p className="studio-lead">I’m an entry-level full-stack developer with practical experience from personal projects and volunteer collaboration.</p>
      <JourneyRows />
    </section>
    <section className="studio-page-block" aria-labelledby="about-skills">
      <IndexLabel>TOOLKIT</IndexLabel>
      <h2 id="about-skills">Technical skills.</h2>
      <StaggerReveal className="studio-skill-grid">
        {technologyGroups.map(({ title, technologies }) => <div key={title}>
          <h3>{title}</h3><ul>{technologies.map(({ name }) => <li key={name}>{name}</li>)}</ul>
        </div>)}
      </StaggerReveal>
    </section>
    <section className="studio-page-block studio-learning" aria-labelledby="learning-title">
      <IndexLabel>CURRENT FOCUS</IndexLabel>
      <h2 id="learning-title">What I’m learning.</h2>
      <ul>{learningTopics.map(({ name, icon: Icon }) => <li key={name}><Icon size={21} aria-hidden="true" />{name}</li>)}</ul>
    </section>
  </article>;
}
