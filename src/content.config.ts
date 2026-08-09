import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/*
 * Blog post collection. Frontmatter is validated with types.
 * Add posts as .md / .mdx in src/content/blog/ (the theme user's content area).
 */
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags: z.array(z.string()).default([]),
			author: z.string().optional(),
			/** When true, the post is excluded from listings and detail pages in production builds */
			draft: z.boolean().default(false),
			/** Eyecatch image (optional). Relative path from src/content/blog */
			heroImage: image().optional(),
		}),
});

/*
 * Portfolio (project) collection. Body is a case study.
 * Add projects as .md / .mdx in src/content/work/.
 */
const work = defineCollection({
	loader: glob({ base: './src/content/work', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			/** Primary category used for filtering */
			category: z.string(),
			/** Tech stack used */
			tech: z.array(z.string()).default([]),
			year: z.number(),
			role: z.string().optional(),
			client: z.string().optional(),
			/** Public site / repository (optional) */
			url: z.string().url().optional(),
			repo: z.string().url().optional(),
			/** Thumbnail (optional). Falls back to a gradient placeholder when absent */
			thumbnail: image().optional(),
			featured: z.boolean().default(false),
			/** Sort order (lower first). Ties resolve to newest year first */
			order: z.number().default(0),
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog, work };
