import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    stack: z.array(z.string()),
    repo_url: z.string().url(),
    demo_url: z.string().url().optional().or(z.literal('')),
    featured: z.boolean().default(true),
    diagram_id: z.enum(['torre-de-control', 'mi-busqueda-laboral', 'onproduction-app']),
    methodology_note: z.string().optional(),
    key_metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ).length(3),
    order: z.number().int(),
  }),
});

export const collections = { projects };
