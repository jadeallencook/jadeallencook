// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://jadeallencook.com',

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