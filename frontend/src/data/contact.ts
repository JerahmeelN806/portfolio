type AdditionalPlatform = { id: string; enabled: boolean; label: string; detail: string; profileUrl: string };

// Confirm ownership before enabling a destination. This file ships with the site,
// so leave unpublished handles, addresses, and numbers blank.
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
  additionalPlatforms: [] as readonly AdditionalPlatform[],
} as const;

export const contactDetails = {
  email: contactConfig.email.address,
  github: contactConfig.github.profileUrl,
  cv: '/cv/Jerahmeel_Njoku_CV.pdf',
} as const;

export type ContactId = 'linkedin' | 'github' | 'email' | 'whatsapp' | 'discord' | 'cv' | `platform:${string}`;
export interface ContactDestination {
  id: ContactId;
  label: string;
  detail: string;
  href?: string;
  copyText?: string;
  newTab?: boolean;
}

function validPublicUrl(href: string, host?: string) {
  try {
    const url = new URL(href);
    return url.protocol === 'https:' && !url.username && !url.password &&
      (!host || ((url.hostname === host || url.hostname.endsWith(`.${host}`)) && url.pathname !== '/'));
  } catch { return false; }
}

const channels: ContactDestination[] = [];
export const publicEmail = contactConfig.email.enabled && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(contactConfig.email.address)
  ? { address: contactConfig.email.address, href: `mailto:${contactConfig.email.address}` }
  : undefined;
if (publicEmail) {
  channels.push({ id: 'email', label: 'Email', detail: publicEmail.address, href: publicEmail.href });
}
if (contactConfig.linkedin.enabled && validPublicUrl(contactConfig.linkedin.profileUrl, 'linkedin.com')) {
  channels.push({ id: 'linkedin', label: 'LinkedIn', detail: contactConfig.linkedin.detail, href: contactConfig.linkedin.profileUrl, newTab: true });
}
if (contactConfig.github.enabled && validPublicUrl(contactConfig.github.profileUrl, 'github.com')) {
  channels.push({ id: 'github', label: 'GitHub', detail: `@${new URL(contactConfig.github.profileUrl).pathname.replace(/^\//, '')}`, href: contactConfig.github.profileUrl, newTab: true });
}
if (contactConfig.whatsapp.enabled && /^\d{7,15}$/.test(contactConfig.whatsapp.professionalNumber)) {
  channels.push({ id: 'whatsapp', label: 'WhatsApp', detail: contactConfig.whatsapp.detail, href: `https://wa.me/${contactConfig.whatsapp.professionalNumber}`, newTab: true });
}
if (contactConfig.discord.enabled && contactConfig.discord.username.trim()) {
  const username = contactConfig.discord.username.trim();
  channels.push({ id: 'discord', label: 'Discord', detail: username, copyText: username });
}
for (const platform of contactConfig.additionalPlatforms) {
  if (!platform.enabled || !platform.id.trim() || !platform.label.trim() || !platform.detail.trim() || !validPublicUrl(platform.profileUrl)) continue;
  const id = `platform:${platform.id.trim()}` as const;
  if (channels.some((channel) => channel.id === id)) continue;
  channels.push({ id, label: platform.label.trim(), detail: platform.detail.trim(), href: platform.profileUrl, newTab: true });
}
export const contactChannels: readonly ContactDestination[] = channels;

export const cvDestination: ContactDestination = {
  id: 'cv', label: 'View my CV', detail: 'Open or download the PDF',
  href: contactDetails.cv, newTab: true,
};

export function requestContactMenu() {
  window.dispatchEvent(new CustomEvent('websy:open-contact', { detail: { trigger: document.activeElement } }));
}
