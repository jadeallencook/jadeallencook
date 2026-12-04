// /sitemap.xml, built at build time. Lists every page at its canonical URL
// (no trailing slash, matching <link rel="canonical">), plus each blog post
// with its last-changed date. Hand-rolled instead of @astrojs/sitemap so the
// file lives at /sitemap.xml and URLs match the canonicals exactly.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { canonicalUrl } from '../lib/structured-data';

// Pages kept out of search results (they print <meta name="robots"
// content="noindex">). Add any new noindex page here too.
const excluded = new Set(['/404', '/thanks']);

// Every static page in src/pages, from its file path.
const pagePaths = Object.keys(
  import.meta.glob('./**/*.{astro,md,mdx}', { eager: false })
)
  .filter((file) => !file.includes('['))
  .map((file) =>
    file
      .replace(/^\.\//, '/')
      .replace(/\.(astro|mdx?)$/, '')
      .replace(/\/index$/, '/')
  )
  .map((path) => (path === '' ? '/' : path))
  .filter((path) => !excluded.has(path));

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const entries = [
    ...pagePaths.map((path) => ({ loc: canonicalUrl(path) })),
    ...posts.map((post) => {
      const changed = post.data.updatedDate ?? post.data.pubDate;
      return {
        loc: canonicalUrl(`/blog/${post.id}`),
        lastmod: changed?.toISOString().slice(0, 10),
      };
    }),
  ].sort((a, b) => a.loc.localeCompare(b.loc));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    ({ loc, lastmod }) =>
      `  <url><loc>${escapeXml(loc)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
