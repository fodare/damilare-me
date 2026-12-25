import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const stringOrList = z.union([z.string(), z.array(z.string())]);

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog/blog-posts' }),
  schema: z
    .object({
      title: z.string().min(1),
      description: z.string().optional(),
      author: z.string().default('Damilare F.'),
      pubDate: z.coerce.date().optional(),
      date: z.coerce.date().optional(),        // legacy site name
      updatedDate: z.coerce.date().optional(),
      tags: stringOrList.optional(),
      tag: stringOrList.optional(),            // legacy site name
      draft: z.boolean().default(false),
      sponsored: z.boolean().default(false),
    })
    .strict()
    .transform((data, ctx) => {
      const pubDate = data.pubDate ?? data.date;
      if (!pubDate) {
        ctx.addIssue({ code: 'custom', message: 'Missing pubDate (or legacy date)' });
        return z.NEVER;
      }
      const raw = data.tags ?? data.tag ?? [];
      const list = Array.isArray(raw) ? raw : raw.split(',');
      const tags = [...new Set(list.map((t) => t.trim().toLowerCase()).filter(Boolean))];
      return {
        title: data.title,
        description: data.description,
        author: data.author,
        pubDate,
        updatedDate: data.updatedDate,
        tags,
        draft: data.draft,
        sponsored: data.sponsored,
      };
    }),
});

export const collections = { blog };