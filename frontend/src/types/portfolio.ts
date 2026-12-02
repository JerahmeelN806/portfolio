export type ProjectCategory = 'Full-Stack' | 'Frontend';
export type ProjectStatus = 'In Progress' | 'Portfolio Project' | 'Design Exploration';

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  accent: string;
  summary: string;
  stack: readonly string[];
  image?: ProjectImage;
  overview: string;
  problem: string;
  solution: string;
  role: string;
  implemented: readonly string[];
  planned?: readonly string[];
  challenge: string;
  takeaway: string;
}
