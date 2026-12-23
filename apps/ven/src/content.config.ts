import { defineCollection, z } from 'astro:content';
import { blogApiLoader } from '@prooq/ui/blog-loader';

const blog = defineCollection({
  loader: blogApiLoader('VE'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    heroImage: z.string().optional(),
    author: z.string().default('Kenny Diaz'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
