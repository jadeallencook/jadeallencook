// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://jadeallencook.com',

  image: {
    domains: ['i.ytimg.com'],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react(), mdx()],
});