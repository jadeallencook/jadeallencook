// Content collections. Blog posts are markdown (.md) or MDX (.mdx,
// for posts that use article components) files in src/content/blog/;
// the file name is the URL slug (/blog/<file-name>).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    // The h1 and the <title>.
    title: z.string(),
    // Meta description and link preview text. Aim for 150 to 160 characters.
    description: z.string(),
    // Optional: shown on the post and used for sorting once posts have dates.
    pubDate: z.coerce.date().optional(),
  }),
});

export const collections = { blog };
