import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/projects' }),
	schema: z.object({
		name: z.string(),
		date: z.coerce.date(), // sorts newest first; the year is shown
		dateLabel: z.string().optional(), // shown instead of the year
		status: z.enum(['live', 'in-progress', 'archived']).optional(),
		description: z.string(),
		tags: z.array(z.string()),
		source: z.string().optional(),
		live: z.string().optional(),
		writeup: z.string().optional(),
	}),
});

export const collections = { projects };
