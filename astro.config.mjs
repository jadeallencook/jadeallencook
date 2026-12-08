// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

// Production URL. On Vercel preview builds, absolute URLs built from `site`
// (og:image, twitter:image, og:url, JSON-LD image URLs, FormSubmit's _next)
// point at the preview host instead, so a shared preview link shows its own
// share image (new images don't exist on production until merge). The
// branch alias (VERCEL_BRANCH_URL) is preferred so the URL stays stable
// across pushes. Canonical links always use SITE_URL in
// src/lib/structured-data.ts, so they stay on production. Vercel already
// sends `X-Robots-Tag: noindex` on preview deployments.
const PRODUCTION_SITE = 'https://jadeallencook.com';
const previewHost =
  process.env.VERCEL_ENV === 'preview'
    ? process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL
    : undefined;

// https://astro.build/config
export default defineConfig({
  site: previewHost ? `https://${previewHost}` : PRODUCTION_SITE,

  // Inline page CSS into the HTML. Small site, small CSS (~15 KB gzipped):
  // one fewer render-blocking request beats caching it. Without this the
  // homepage's story-animation CSS shipped as a second blocking stylesheet
  // and Lighthouse mobile FCP went from 0.8s to 1.2s.
  build: {
    inlineStylesheets: 'always',
  },

  image: {
    domains: ['i.ytimg.com'],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react(), mdx()],
});