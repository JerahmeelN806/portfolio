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
  categoryLabel?: string;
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
  repositoryUrl?: string;
  liveUrl?: string;
}

export interface Article { slug: string; title: string; category: string; summary: string; status: 'idea' | 'draft' | 'published'; publishedAt?: string; cover?: ProjectImage; }
export interface Certification { title: string; issuer: string; verifiedAt?: string; credentialUrl?: string; }
export interface Milestone { title: string; description: string; status: string; verifiedAt?: string; }
export interface PortfolioContent { introduction: string; philosophy: string; services: readonly string[]; }
