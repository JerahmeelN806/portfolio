import { BookOpen, Box, Download, Gamepad2, Target, UserRound, UsersRound } from 'lucide-react';
import { StaggerReveal, TextReveal } from '../components/animations/Reveal';
import { WaveLines } from '../components/effects/Atmosphere';
import { Sculpture } from '../components/three/Sculpture';
import { Eyebrow, InteractiveCard, MagneticButton } from '../components/ui/Primitives';
import { profile } from '../data/profile';

const highlights = [
  { name: 'Problem Solving', description: 'I break down complex ideas into practical solutions.', Icon: Box, effect: 'pieces' },
  { name: 'Collaboration', description: 'I’m open to teamwork, feedback, and building together.', Icon: UsersRound, effect: 'nodes' },
  { name: 'Currently Learning', description: 'Backend engineering and mobile app development.', Icon: BookOpen, effect: 'pages' },
  { name: 'Interests', description: 'Technology, product design, and building useful apps.', Icon: Gamepad2, effect: 'orbit' },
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
        <InteractiveCard className="approach-card">
          <Target /><h2>My Approach</h2><p>Build, learn, iterate. I want the result to be simple to use and practical to maintain.</p>
          <WaveLines className="approach-wave" />
        </InteractiveCard>
        {highlights.map(({ name, description, Icon, effect }) => (
          <InteractiveCard className={`about-card about-card--${effect}`} key={name}>
            <Icon /><div><h2>{name}</h2><p>{description}</p></div><span className="bento-glyph" aria-hidden="true"><i /><i /><i /></span>
          </InteractiveCard>
        ))}
      </StaggerReveal>
    </section>
  );
}
