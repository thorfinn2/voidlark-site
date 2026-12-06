export const site = {
  name: 'Void Lark',
  domain: 'voidlark.me',
  url: 'https://voidlark.me',
  github: 'https://github.com/thorfinn2',
  githubHandle: 'thorfinn2',
  repo: 'https://github.com/thorfinn2/voidlark-site',
  issues: 'https://github.com/thorfinn2/voidlark-site/issues',
  // false tant que les dépôts GitHub sont privés : aucun lien vers eux (ils répondraient 404).
  // Passer à true quand le propriétaire les publie : les cartes et les liens réapparaissent.
  reposPublic: false,
  // Adresse professionnelle du domaine, sans nom civil. Laisser contactEmailPublic à false
  // tant que la boîte et le transfert DNS n'existent pas (la zone a aujourd'hui un MX nul).
  contactEmail: 'contact@voidlark.me',
  contactEmailPublic: false,
  year: 2026,
} as const;

// Les textes (FR, EN, ZH) sont dans src/i18n/. Ici : seulement les données communes.
export const projects = [
  { slug: 'voidlark-cloudlab', url: 'https://github.com/thorfinn2/voidlark-cloudlab' },
  { slug: 'voidlark-secapi', url: 'https://github.com/thorfinn2/voidlark-secapi' },
  { slug: 'voidlark-homelab', url: 'https://github.com/thorfinn2/voidlark-homelab' },
] as const;
