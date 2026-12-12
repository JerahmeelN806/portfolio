import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { SimpleIcon } from 'simple-icons';
import {
  siCss, siExpress, siFramer, siGit, siGithub, siGsap, siHtml5,
  siJavascript, siNodedotjs, siPnpm, siPostgresql, siPrisma, siPython,
  siReact, siTailwindcss, siTypescript, siVercel, siVite,
} from 'simple-icons';
import { useAnimation } from '../animations/preferences';
import vscodeIcon from '../../assets/vscode-stable.svg';

type Skill = { name: string; icon: SimpleIcon | 'api' | 'vscode'; darkColor?: string };

const skills: readonly Skill[] = [
  { name: 'HTML5', icon: siHtml5 }, { name: 'CSS3', icon: siCss },
  { name: 'JavaScript', icon: siJavascript }, { name: 'TypeScript', icon: siTypescript },
  { name: 'React', icon: siReact }, { name: 'Tailwind CSS', icon: siTailwindcss },
  { name: 'GSAP', icon: siGsap }, { name: 'Motion for React', icon: siFramer },
  { name: 'Node.js', icon: siNodedotjs }, { name: 'Express.js', icon: siExpress, darkColor: '#F5F5F5' },
  { name: 'PostgreSQL', icon: siPostgresql }, { name: 'Prisma', icon: siPrisma, darkColor: '#B7C9DB' },
  { name: 'REST APIs', icon: 'api' }, { name: 'Python', icon: siPython },
  { name: 'Git', icon: siGit }, { name: 'GitHub', icon: siGithub, darkColor: '#F5F5F5' },
  { name: 'Vite', icon: siVite }, { name: 'pnpm', icon: siPnpm },
  { name: 'Vercel', icon: siVercel, darkColor: '#F5F5F5' }, { name: 'VS Code', icon: 'vscode' },
];

function Mark({ skill }: { skill: Skill }) {
  if (skill.icon === 'vscode') return <img src={vscodeIcon} width="27" height="27" alt="" loading="lazy" />;
  if (skill.icon === 'api') return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m8 4-5 8 5 8M16 4l5 8-5 8M14 3l-4 18" /></svg>;
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={skill.icon.path} /></svg>;
}

function Row({ items, reverse, running }: { items: readonly Skill[]; reverse?: boolean; running: boolean }) {
  const sequence = (duplicate: boolean) => <div className="marquee-sequence" role={duplicate ? undefined : 'list'} aria-hidden={duplicate || undefined} key={duplicate ? 'copy' : 'original'}>
    {items.map((skill) => {
      const brand = typeof skill.icon === 'object' ? `#${skill.icon.hex}` : '#D73515';
      const style = { '--brand-color': brand, '--brand-color-dark': skill.darkColor ?? brand } as CSSProperties;
      return <span className="marquee-item" role={duplicate ? undefined : 'listitem'} style={style} key={skill.name}>
        <span className="marquee-mark"><Mark skill={skill} /></span><span>{skill.name}</span>
      </span>;
    })}
  </div>;

  return <div className={`marquee-row${reverse ? ' marquee-row--reverse' : ''}`}>
    <div className="marquee-viewport">
      <div className="marquee-track" data-running={running}>{sequence(false)}{sequence(true)}</div>
    </div>
  </div>;
}

export function SkillsMarquee() {
  const section = useRef<HTMLElement>(null);
  const { enabled } = useAnimation();
  const [visible, setVisible] = useState(false);
  const [tabActive, setTabActive] = useState(!document.hidden);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const target = section.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .01 });
    const onVisibility = () => setTabActive(!document.hidden);
    observer.observe(target);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', onVisibility); };
  }, []);

  const running = enabled && visible && tabActive && !paused;
  return <section id="technology" ref={section} className="technology-section" aria-labelledby="technology-title">
    <div className="container-width technology-heading">
      <div><span className="section-label">Working with</span><h2 id="technology-title">The tools behind the work.</h2></div>
      <button type="button" className="marquee-toggle" onClick={() => setPaused((value) => !value)}
        aria-label={paused ? 'Resume skills animation' : 'Pause skills animation'}>
        <span aria-hidden="true">{paused ? '↗' : 'Ⅱ'}</span>{paused ? 'Resume motion' : 'Pause motion'}
      </button>
    </div>
    <div className="marquee-rows">
      <Row items={skills.slice(0, 10)} running={running} />
      <Row items={skills.slice(10)} reverse running={running} />
    </div>
  </section>;
}
