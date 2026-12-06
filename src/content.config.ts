import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    template: z.boolean().default(false),
    lang: z.enum(['fr', 'en', 'zh']).default('fr'),
    // Clé commune aux traductions d’une même note ; absente = nom du fichier français.
    key: z.string().optional(),
  }),
});

export const collections = { blog };
