import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Journal posts: src/content/journal/<slug>.md */
const journal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    answer: z.string().default(''),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    products: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { journal };
