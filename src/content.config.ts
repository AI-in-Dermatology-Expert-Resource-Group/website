import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const article = z.object({
  title: z.string(),
  description: z.string(),
  /** Position in the section's reading order (lower comes first). */
  order: z.number().default(100),
  updated: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  /** "draft" shows a banner until a group member has reviewed the piece. */
  status: z.enum(['draft', 'reviewed']).default('draft'),
  reviewedBy: z.array(z.string()).default([]),
});

export const collections = {
  learn: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/learn' }), schema: article }),
  applications: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/applications' }), schema: article }),
};
