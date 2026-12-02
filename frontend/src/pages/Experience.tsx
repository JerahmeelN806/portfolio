import { BookOpen, Box, CodeXml, Flag, FolderGit2, Layers3, Rocket, UsersRound } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from '../components/animations/platform';
import { useAnimation } from '../components/animations/preferences';
import { PageHeading } from '../components/ui/Primitives';

const milestones = [
  { title: 'Exploring Web Development', copy: 'I started with HTML, CSS, and JavaScript and learned how to turn an idea into a working page.', mark: 'Early journey', Icon: CodeXml },
  { title: 'Building Personal Projects', copy: 'I built practice projects to get better at debugging, breaking down problems, and making interfaces responsive.', mark: 'Hands-on practice', Icon: Box },
  { title: 'Building Websites for Friends', copy: 'I worked with friends to translate their ideas into pages they could share.', mark: 'Independent projects', Icon: FolderGit2 },
  { title: 'Volunteer Team Collaboration', copy: 'I worked alongside a team on volunteer projects and gained practice with feedback, Git workflows, and shared code.', mark: 'Volunteer work', Icon: UsersRound },
  { title: 'Independent Full-Stack Development', copy: 'I began connecting frontend interfaces to APIs and learning how to model and store application data.', mark: 'Full-stack practice', Icon: Layers3 },
  { title: 'Currently Building FixFlow', copy: 'I’m developing a service operations concept to sharpen my backend architecture and system design skills.', mark: 'In progress', Icon: Rocket },
  { title: 'Continuous Learning', copy: 'I’m exploring database design and mobile development while improving my frontend craft.', mark: 'Ongoing', Icon: BookOpen },
];

function AnimatedTimeline() {
  const timeline = useRef<HTMLOListElement>(null);
  const { enabled } = useAnimation();
  useLayoutEffect(() => {
    if (!enabled || !timeline.current) return;
    const context = gsap.context(() => {
      gsap.fromTo('.journey-line-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: timeline.current, start: 'top 70%', end: 'bottom 70%', scrub: 0.55 } });
      gsap.utils.toArray<HTMLElement>('[data-milestone]').forEach((item) => {
        gsap.fromTo(item.querySelector('.journey-content'), { x: 19, opacity: 0.45 }, { x: 0, opacity: 1, duration: 0.7,
          ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 91%', once: true } });
        gsap.to(item.querySelector('.journey-node'), { scale: 1.35, opacity: 1, duration: 0.36,
          scrollTrigger: { trigger: item, start: 'top 70%', toggleActions: 'play none none reverse' } });
      });
    }, timeline);
    return () => context.revert();
  }, [enabled]);
  return <ol ref={timeline} className="journey">
    {milestones.map(({ title, copy, mark, Icon }, index) => (
      <li key={title} data-milestone>
        {index === 0 && <span className="journey-line" aria-hidden="true"><i className="journey-line-fill" /></span>}
        <span className="journey-node" aria-hidden="true" />
        <div className="journey-icon"><Icon size={31} strokeWidth={1.65} /></div>
        <div className="journey-content"><h2>{title}</h2><p>{copy}</p>
          {mark === 'In progress' && <Link to="/projects/fixflow" className="text-link">Explore FixFlow</Link>}
        </div>
        <span className="journey-tag">{mark}</span>
      </li>
    ))}
  </ol>;
}

export default function Experience() {
  return <section className="container-width page-section experience-page">
    <PageHeading label="My Journey" icon={Flag} lines={['My development', 'journey so far.']} accent={1}
      description="A hands-on journey of building projects, working with others, and growing as a developer." />
    <AnimatedTimeline />
  </section>;
}
