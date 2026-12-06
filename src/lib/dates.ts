import type { Locale } from '../i18n';

const options = {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
} as const;

const formatters: Record<Locale, Intl.DateTimeFormat> = {
  fr: new Intl.DateTimeFormat('fr-FR', options),
  en: new Intl.DateTimeFormat('en-GB', options),
  zh: new Intl.DateTimeFormat('zh-CN', options),
};

export function formatDate(date: Date, locale: Locale = 'fr'): string {
  return formatters[locale].format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
