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
  legal: { fr: '/mentions/', en: '/legal/' },
} as const;

export type RouteKey = keyof typeof routes | 'notfound';

export function routePath(locale: Locale, key: keyof typeof routes): string {
  const path = routes[key][locale];
  if (locale === defaultLocale) return path;
  return `/${locale}${path}`;
}

export function switchTarget(key: RouteKey): keyof typeof routes {
  if (key === 'notfound') return 'home';
  return key;
}
