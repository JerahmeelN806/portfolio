import { projects } from '../data/projects';
import type { Article, Certification, PortfolioContent, Project } from '../types/portfolio';

export interface PortfolioService {
  listProjects(): Promise<readonly Project[]>;
  getProject(slug: string): Promise<Project | undefined>;
}

export const portfolioService: PortfolioService = {
  listProjects: async () => projects,
  getProject: async (slug) => projects.find((project) => project.slug === slug),
};

export interface ContactDraft {
  name: string;
  email: string;
  projectType: string;
  subject: string;
  message: string;
}

export interface ContactService {
  send(draft: ContactDraft): Promise<{ receiptId: string }>;
}

// Contracts for a future content backend. The public site currently uses local content.
export interface ArticleService {
  listArticles(): Promise<readonly Article[]>;
  getArticle(slug: string): Promise<Article | undefined>;
}
export interface CertificationService { listCertifications(): Promise<readonly Certification[]>; }
export interface ContentService { getContent(): Promise<PortfolioContent>; }

export function createContactEmail(recipient: string, draft: ContactDraft) {
  const body = [draft.message, '', `Project type: ${draft.projectType}`, `From: ${draft.name} <${draft.email}>`].join('\r\n');
  return `mailto:${recipient}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(body)}`;
}
