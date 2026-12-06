// Every value imported into this client build is public. Add optional values only
// when you intend to publish them, and enable the corresponding channel then.
export const contactDetails = {
  email: 'jerahmeel657@gmail.com',
  github: 'https://github.com/JerahmeelN806',
  cv: '/cv/Jerahmeel_Njoku_CV.pdf',
} as const;

type OptionalLink = { enabled: boolean; href: string; detail: string };
type OptionalCopy = { enabled: boolean; username: string };

export const optionalPublicContacts: {
  whatsapp: OptionalLink;
  discord: OptionalCopy;
  linkedin: OptionalLink;
  instagram: OptionalLink;
} = {
  whatsapp: { enabled: false, href: '', detail: 'Message me on WhatsApp' },
  discord: { enabled: false, username: '' },
  linkedin: { enabled: false, href: '', detail: 'Connect on LinkedIn' },
  instagram: { enabled: false, href: '', detail: 'Follow on Instagram' },
};

export type ContactId = 'whatsapp' | 'email' | 'discord' | 'linkedin' | 'github' | 'instagram' | 'cv';
export interface ContactDestination {
  id: ContactId;
  label: string;
  detail: string;
  href?: string;
  copyText?: string;
  newTab?: boolean;
}

function validPublicUrl(href: string, host: string) {
  try {
    const url = new URL(href);
    return url.protocol === 'https:' && (url.hostname === host || url.hostname.endsWith(`.${host}`));
  } catch { return false; }
}

const channels: ContactDestination[] = [];
if (optionalPublicContacts.whatsapp.enabled && validPublicUrl(optionalPublicContacts.whatsapp.href, 'wa.me')) {
  channels.push({ id: 'whatsapp', label: 'WhatsApp', detail: optionalPublicContacts.whatsapp.detail, href: optionalPublicContacts.whatsapp.href, newTab: true });
}
channels.push({ id: 'email', label: 'Email', detail: contactDetails.email, href: `mailto:${contactDetails.email}` });
if (optionalPublicContacts.discord.enabled && optionalPublicContacts.discord.username.trim()) {
  channels.push({ id: 'discord', label: 'Discord', detail: optionalPublicContacts.discord.username, copyText: optionalPublicContacts.discord.username });
}
if (optionalPublicContacts.linkedin.enabled && validPublicUrl(optionalPublicContacts.linkedin.href, 'linkedin.com')) {
  channels.push({ id: 'linkedin', label: 'LinkedIn', detail: optionalPublicContacts.linkedin.detail, href: optionalPublicContacts.linkedin.href, newTab: true });
}
if (validPublicUrl(contactDetails.github, 'github.com')) {
  channels.push({ id: 'github', label: 'GitHub', detail: `@${new URL(contactDetails.github).pathname.replace(/^\//, '')}`, href: contactDetails.github, newTab: true });
}
if (optionalPublicContacts.instagram.enabled && validPublicUrl(optionalPublicContacts.instagram.href, 'instagram.com')) {
  channels.push({ id: 'instagram', label: 'Instagram', detail: optionalPublicContacts.instagram.detail, href: optionalPublicContacts.instagram.href, newTab: true });
}
export const contactChannels: readonly ContactDestination[] = channels;

export const cvDestination: ContactDestination = {
  id: 'cv', label: 'View my CV', detail: 'Read it, then download the PDF',
  href: contactDetails.cv, newTab: true,
};

export function requestContactMenu() {
  window.dispatchEvent(new CustomEvent('websy:open-contact', { detail: { trigger: document.activeElement } }));
}
