import type { APIContext } from 'astro';
import { buildFeed } from '../../lib/feed';
import type { Locale } from '../../i18n';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'zh' } }];
}

export async function GET(context: APIContext) {
  return buildFeed(context, context.params.locale as Locale);
}
