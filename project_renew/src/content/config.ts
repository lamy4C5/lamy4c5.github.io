/**
 * content/config.ts
 * Configuration for Astro Content Collections
 * 
 * Defines schemas for structured content types (posts)
 */
import { defineCollection, z } from 'astro:content';

/**
 * Post collection schema
 * Validates all post markdown files to ensure they have required frontmatter
 */
const postsCollection = defineCollection({
  type: 'content', // 'content' for Markdown/MDX files
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(), // ISO format date (YYYY-MM-DD)
    tags: z.array(z.string()),
    coverImage: z.string(),
    draft: z.boolean().optional().default(false),
  }),
});

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    tags: z.array(z.string()),
    coverImage: z.string().optional(),
    repoUrl: z.string().optional(),
    demoUrl: z.string().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

// Export the collections to register them
export const collections = {
  'posts': postsCollection,
  'projects': projectsCollection,
}; 