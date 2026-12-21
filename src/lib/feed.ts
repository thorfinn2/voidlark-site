import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { rssLanguage, t, type Locale } from '../i18n';
import { postHref, publishedPosts } from './posts';
import { site } from '../data/site';

export async function buildFeed(context: APIContext, locale: Locale) {
  if (!context.site) {
    throw new Error('Le champ site manque dans astro.config.');
  }

  const posts = await publishedPosts(locale);

  return rss({
    title: site.name,
    description: t(locale).rss.description,
    site: context.site,
    trailingSlash: true,
    customData: `<language>${rssLanguage[locale]}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postHref(post),
      categories: [...post.data.tags],
    })),
  });
}
