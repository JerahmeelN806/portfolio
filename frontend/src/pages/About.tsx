import { BookOpen, Box, Download, Gamepad2, UserRound, UsersRound } from 'lucide-react';
import { StaggerReveal, TextReveal } from '../components/animations/Reveal';
import { Sculpture } from '../components/three/Sculpture';
import { Eyebrow, MagneticButton } from '../components/ui/Primitives';
import { profile } from '../data/profile';

const highlights = [
  { name: 'Problem solving', description: 'I break down complex ideas into practical solutions.', Icon: Box },
  { name: 'Collaboration', description: 'I’m open to teamwork, feedback, and building together.', Icon: UsersRound },
  { name: 'Currently learning', description: 'Backend engineering and mobile app development.', Icon: BookOpen },
  { name: 'Curiosity', description: 'Technology, product design, and building useful apps.', Icon: Gamepad2 },
];

export default function About() {
  return (
    <section className="container-width page-section about-page">
      <div className="about-intro">
        <div className="about-copy">
          <Eyebrow icon={UserRound}>About Me</Eyebrow>
          <TextReveal lines={['A developer who', 'loves building', 'useful things.']} accent={2} />
          <p>I’m Jerahmeel Njoku, a full-stack developer who enjoys turning ideas, designs, and real problems into reliable web applications.</p>
          <MagneticButton href={profile.cv} download><Download size={17} /> Download CV</MagneticButton>
        </div>
        <Sculpture kind="glass" />
      </div>
      <StaggerReveal className="about-grid">
        <section className="approach-card">
          <span className="eyebrow">The approach</span><h2>Useful first.<br /><em>Beautiful always.</em></h2>
          <p>Build, learn, iterate. I want the result to be simple to use and practical to maintain.</p>
        </section>
        {highlights.map(({ name, description, Icon }) => (
          <section className="about-card" key={name}>
            <Icon aria-hidden="true" /><div><h2>{name}</h2><p>{description}</p></div>
          </section>
        ))}
      </StaggerReveal>
    </section>
  );
}
