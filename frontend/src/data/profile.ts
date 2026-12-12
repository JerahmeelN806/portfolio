import { Atom, Braces, CodeXml, Database, FileCode2, GitBranch, Github, Layers3, Monitor, Smartphone, Terminal, Wind, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { contactDetails } from './contact';

export const profile = {
  name: 'Jerahmeel Njoku',
  role: 'Full-Stack Developer',
  introduction: 'I design and develop modern web applications, combining intuitive frontend experiences with reliable backend systems. I enjoy turning real-world problems into functional digital products.',
  ...contactDetails,
} as const;

export interface Technology {
  name: string;
  color: string;
  glyph?: string;
  icon?: LucideIcon;
}

export const technologyGroups: {
  title: string;
  description: string;
  icon: LucideIcon;
  technologies: Technology[];
}[] = [
  {
    title: 'Frontend Development',
    description: 'Responsive interfaces, thoughtful interactions, and motion.',
    icon: CodeXml,
    technologies: [
      { name: 'HTML5', color: '#ff7747', glyph: '5' },
      { name: 'CSS3', color: '#6fa6ff', glyph: '3' },
      { name: 'JavaScript', color: '#f7df43', glyph: 'JS' },
      { name: 'TypeScript', color: '#75b9ff', glyph: 'TS' },
      { name: 'React', color: '#26d8fa', icon: Atom },
      { name: 'Tailwind CSS', color: '#29e0ed', icon: Wind },
      { name: 'GSAP', color: '#b5fa54', icon: Zap },
      { name: 'Motion for React', color: '#f0f0f0', icon: Zap },
    ],
  },
  {
    title: 'Backend & Full-Stack',
    description: 'Server-side logic, APIs, and working with data.',
    icon: Layers3,
    technologies: [
      { name: 'Node.js', color: '#9ce65b', glyph: '⬡' },
      { name: 'Express.js', color: '#e7ebf5', glyph: 'ex' },
      { name: 'PostgreSQL', color: '#6bb5ec', icon: Database },
      { name: 'Prisma', color: '#86a2b7', icon: Database },
      { name: 'Python', color: '#ffde67', glyph: 'Py' },
      { name: 'REST APIs', color: '#82e6ff', icon: Braces },
    ],
  },
  {
    title: 'Development Tools',
    description: 'Tools for writing, reviewing, testing, and shipping code.',
    icon: Terminal,
    technologies: [
      { name: 'Git', color: '#ff7453', icon: GitBranch },
      { name: 'GitHub', color: '#f6f5ff', icon: Github },
      { name: 'VS Code', color: '#4ab8ff', icon: FileCode2 },
      { name: 'Vite', color: '#aa88ff', icon: Zap },
      { name: 'pnpm', color: '#f6bc47', glyph: '▦' },
      { name: 'Vercel', color: '#fff', glyph: '▲' },
    ],
  },
];

export const homeTechnologies = ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'GitHub', 'Vercel']
  .flatMap((name) => technologyGroups.flatMap(({ technologies }) => technologies).filter((tech) => tech.name === name));

export const learningTopics = [
  { name: 'Backend architecture', icon: Layers3 },
  { name: 'Database design', icon: Database },
  { name: 'Mobile app development', icon: Smartphone },
];

export const focusAreas = [
  { title: 'Full-Stack', description: 'Development', icon: Layers3 },
  { title: 'Web & App', description: 'Development', icon: Monitor },
];
