// Content collections. Blog posts are markdown (.md) or MDX (.mdx,
// for posts that use article components) files in src/content/blog/;
// the file name is the URL slug (/blog/<file-name>).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      // The h1 and the <title>.
      title: z.string(),
      // Optional shorter <title> / link preview title, when the h1 is long.
      // The <title> gets " | Jade Allen Cook" added, so keep this at 42
      // characters or fewer (60 in total).
      seoTitle: z.string().optional(),
      // Meta description and link preview text. 155 characters max, so
      // search results don't cut it off.
      description: z.string(),
      // Optional: shown on the post and used for sorting once posts have dates.
      pubDate: z.coerce.date().optional(),
      // Optional: set when a post is meaningfully revised (dateModified).
      updatedDate: z.coerce.date().optional(),
      // Link preview image: 1200x630 JPG in src/assets/og/ (source in og/),
      // path relative to the post file. Always pass imageAlt with it.
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

export const collections = { blog };
