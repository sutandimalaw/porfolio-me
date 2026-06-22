import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.string(),
    role: z.string(),
    description: z.string(),
    techStack: z.array(z.string()),
    highlights: z.array(z.string()),
    featured: z.boolean(),
    order: z.number(),
  }),
});

export const collections = { projects };
