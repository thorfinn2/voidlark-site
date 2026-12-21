export const site = {
  name: 'Natan Viardot',
  brand: 'voidlark.me',
  domain: 'voidlark.me',
  url: 'https://voidlark.me',
  email: 'natan.viardot@gmail.com',
  linkedin: 'https://www.linkedin.com/in/natan-viardot-742295147',
  github: 'https://github.com/thorfinn2',
  githubHandle: 'thorfinn2',
  repo: 'https://github.com/thorfinn2/voidlark-site',
  cv: '/cv-natan-viardot.pdf',
  year: 2026,
  updated: '2026-12-21',
  updatedLabel: { fr: '21 décembre 2026', en: '21 December 2026' },
} as const;

export const projects = [
  {
    slug: 'homelab',
    repo: 'voidlark-homelab',
    url: 'https://github.com/thorfinn2/voidlark-homelab',
    publicRepo: true,
  },
  {
    slug: 'cloudlab',
    repo: 'voidlark-cloudlab',
    url: 'https://github.com/thorfinn2/voidlark-cloudlab',
    publicRepo: true,
  },
  {
    slug: 'secapi',
    repo: 'voidlark-secapi',
    url: 'https://github.com/thorfinn2/voidlark-secapi',
    publicRepo: true,
  },
  {
    slug: 'badge',
    repo: null,
    url: null,
    publicRepo: false,
  },
] as const;

export type ProjectSlug = (typeof projects)[number]['slug'];
