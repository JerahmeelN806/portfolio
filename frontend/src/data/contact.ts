import { FileText, Github, Mail } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Add a channel only when its destination has been supplied and verified.
export const contactDetails = {
  email: 'jerahmeel657@gmail.com',
  github: 'https://github.com/JerahmeelN806',
  cv: '/cv/Jerahmeel_Njoku_CV.pdf',
} as const;

export interface ContactDestination {
  id: string;
  label: string;
  detail: string;
  href: string;
  icon: LucideIcon;
  newTab?: boolean;
}

export const contactChannels: readonly ContactDestination[] = [
  { id: 'email', label: 'Email', detail: contactDetails.email, href: `mailto:${contactDetails.email}`, icon: Mail },
  { id: 'github', label: 'GitHub', detail: `@${contactDetails.github.split('/').at(-1)}`, href: contactDetails.github, icon: Github, newTab: true },
];

export const cvDestination: ContactDestination = {
  id: 'cv', label: 'View my CV', detail: 'Read it, then download the PDF',
  href: contactDetails.cv, icon: FileText, newTab: true,
};
