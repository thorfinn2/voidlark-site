import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { externalLinks, scrollRegions } from './src/plugins/satteri-extras.js';

export default defineConfig({
  site: 'https://voidlark.me',
  trailingSlash: 'always',
  compressHTML: true,
  prefetch: false,
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr', en: 'en' },
      },
    }),
  ],
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      hastPlugins: [externalLinks, scrollRegions],
    }),
  },
});
