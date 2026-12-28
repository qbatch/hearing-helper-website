import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    /** The short version, shown before the full text. */
    summary: z.array(z.string()),
    summaryNote: z.string(),
  }),
});

export const collections = { legal };
