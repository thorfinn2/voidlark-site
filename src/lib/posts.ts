import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, postPath, type Locale } from '../i18n';

export type Post = CollectionEntry<'blog'>;

/** Les notes françaises sont à la racine de src/content/blog/, les autres dans en/ et zh/. */
export function postSlug(post: Post): string {
  return post.id.replace(/^(?:en|zh)\//, '');
}

/** Clé commune aux traductions d’une même note (par défaut, le nom du fichier français). */
export function postKey(post: Post): string {
  return post.data.key ?? postSlug(post);
}

export function postHref(post: Post): string {
  return postPath(post.data.lang, postSlug(post));
}

export async function publishedPosts(locale: Locale = 'fr'): Promise<Post[]> {
  const posts = await getCollection(
    'blog',
    ({ data }) => !data.draft && data.lang === locale,
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Adresse de chaque traduction d’une note (pour le sélecteur de langue et hreflang). */
export async function postPaths(post: Post): Promise<Record<Locale, string>> {
  const key = postKey(post);
  const paths = {} as Record<Locale, string>;
  for (const locale of locales) {
    const match = (await publishedPosts(locale)).find((item) => postKey(item) === key);
    if (!match) throw new Error(`Traduction ${locale} manquante pour la note « ${key} ».`);
    paths[locale] = postHref(match);
  }
  return paths;
}
