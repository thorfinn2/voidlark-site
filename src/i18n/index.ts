import { fr } from './fr';
import { en } from './en';
import type { Dict } from './fr';

export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

export const htmlLang: Record<Locale, string> = { fr: 'fr', en: 'en' };
export const ogLocale: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US' };
export const switchLabel: Record<Locale, string> = { fr: 'FR', en: 'EN' };
export const languageName: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
};

const dictionaries: Record<Locale, Dict> = { fr, en };
export function t(locale: Locale): Dict {
  return dictionaries[locale];
}

export const routes = {
  home: { fr: '/', en: '/' },
  projects: { fr: '/projets/', en: '/projects/' },
  contact: { fr: '/contact/', en: '/contact/' },
  legal: { fr: '/mentions/', en: '/legal/' },
  blog: { fr: '/blog/', en: '/blog/' },
} as const;

export type RouteKey = keyof typeof routes | 'post' | 'notfound';

export function routePath(locale: Locale, key: keyof typeof routes): string {
  const path = routes[key][locale];
  if (locale === defaultLocale) return path;
  return `/${locale}${path}`;
}

export function postPath(locale: Locale, slug: string): string {
  return locale === defaultLocale ? `/blog/${slug}/` : `/${locale}/blog/${slug}/`;
}

export function rssPath(locale: Locale): string {
  return locale === defaultLocale ? '/rss.xml' : `/${locale}/rss.xml`;
}

export const rssLanguage: Record<Locale, string> = { fr: 'fr-FR', en: 'en' };

export function switchTarget(key: RouteKey): keyof typeof routes {
  if (key === 'post') return 'blog';
  if (key === 'notfound') return 'home';
  return key;
}
