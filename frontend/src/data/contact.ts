// This module is bundled into the public site. Only enable a contact method
// when its value is ready to be published.
export const contactConfig = {
  linkedin: { enabled: false, profileUrl: '', detail: 'Connect on LinkedIn' },
  github: { enabled: true, profileUrl: 'https://github.com/JerahmeelN806' },
  email: { enabled: true, address: 'jerahmeel657@gmail.com' },
  whatsapp: {
    enabled: false,
    // International digits only, without +, spaces, or punctuation.
    professionalNumber: '',
    detail: 'Start a WhatsApp conversation',
  },
  discord: { enabled: false, username: '' },
} as const;

export const contactDetails = {
  email: contactConfig.email.address,
  github: contactConfig.github.profileUrl,
  cv: '/cv/Jerahmeel_Njoku_CV.pdf',
} as const;

export type ContactId = 'linkedin' | 'github' | 'email' | 'whatsapp' | 'discord' | 'cv';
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
if (contactConfig.linkedin.enabled && validPublicUrl(contactConfig.linkedin.profileUrl, 'linkedin.com')) {
  channels.push({ id: 'linkedin', label: 'LinkedIn', detail: contactConfig.linkedin.detail, href: contactConfig.linkedin.profileUrl, newTab: true });
}
if (contactConfig.github.enabled && validPublicUrl(contactConfig.github.profileUrl, 'github.com')) {
  channels.push({ id: 'github', label: 'GitHub', detail: `@${new URL(contactConfig.github.profileUrl).pathname.replace(/^\//, '')}`, href: contactConfig.github.profileUrl, newTab: true });
}
if (contactConfig.email.enabled && /^\S+@\S+\.\S+$/.test(contactConfig.email.address)) {
  channels.push({ id: 'email', label: 'Email', detail: contactConfig.email.address, href: `mailto:${contactConfig.email.address}` });
}
if (contactConfig.whatsapp.enabled && /^\d{7,15}$/.test(contactConfig.whatsapp.professionalNumber)) {
  channels.push({ id: 'whatsapp', label: 'WhatsApp', detail: contactConfig.whatsapp.detail, href: `https://wa.me/${contactConfig.whatsapp.professionalNumber}`, newTab: true });
}
if (contactConfig.discord.enabled && contactConfig.discord.username.trim()) {
  channels.push({ id: 'discord', label: 'Discord', detail: contactConfig.discord.username, copyText: contactConfig.discord.username });
}
export const contactChannels: readonly ContactDestination[] = channels;

export const cvDestination: ContactDestination = {
  id: 'cv', label: 'View my CV', detail: 'Read it, then download the PDF',
  href: contactDetails.cv, newTab: true,
};

export function requestContactMenu() {
  window.dispatchEvent(new CustomEvent('websy:open-contact', { detail: { trigger: document.activeElement } }));
}
