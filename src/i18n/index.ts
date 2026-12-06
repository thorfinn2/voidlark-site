import { fr } from './fr';
import { en } from './en';
import { zh } from './zh';
import type { Dict } from './fr';

// Petit module d’i18n maison : pas de bibliothèque, tout est résolu à la compilation.
export const locales = ['fr', 'en', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

/** Valeur de l’attribut lang (BCP 47) et de hreflang. */
export const htmlLang: Record<Locale, string> = { fr: 'fr', en: 'en', zh: 'zh-Hans' };
export const ogLocale: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US', zh: 'zh_CN' };
/** Libellé visible dans le sélecteur de langue. */
export const switchLabel: Record<Locale, string> = { fr: 'FR', en: 'EN', zh: '中文' };
/** Nom complet, lu par les lecteurs d’écran. */
export const languageName: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
  zh: '中文（简体）',
};

const dictionaries: Record<Locale, Dict> = { fr, en, zh };
export function t(locale: Locale): Dict {
  return dictionaries[locale];
}

/** Pages traduites. Le chemin est celui de la langue, sans préfixe /en ou /zh. */
export const routes = {
  home: { fr: '/', en: '/', zh: '/' },
  projects: { fr: '/projets/', en: '/projects/', zh: '/projects/' },
  contact: { fr: '/contact/', en: '/contact/', zh: '/contact/' },
  legal: { fr: '/mentions/', en: '/legal/', zh: '/legal/' },
  blog: { fr: '/blog/', en: '/blog/', zh: '/blog/' },
} as const;

/** Un article (son chemin dépend de la langue et du slug) et la 404, qui n’a pas d’équivalent par langue. */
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

/** Langue du flux RSS (balise <language>). */
export const rssLanguage: Record<Locale, string> = { fr: 'fr-FR', en: 'en', zh: 'zh-CN' };

/** Page vers laquelle pointe le sélecteur de langue quand la page n’a pas d’équivalent direct (404). */
export function switchTarget(key: RouteKey): keyof typeof routes {
  if (key === 'post') return 'blog';
  if (key === 'notfound') return 'home';
  return key;
}
