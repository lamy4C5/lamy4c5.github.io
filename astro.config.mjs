// @ts-check
// astro.config.mjs
// Astro configuration file for personal website project
// Includes Tailwind CSS integration and Markdown support

import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://lamy4c5.github.io',
  base: '/',
  integrations: [
    tailwind(),
    mdx()
  ],
  markdown: {
    shikiConfig: {
      // Choose from Shiki's built-in themes
      theme: 'github-dark',
      // Enable word wrap to prevent horizontal scrolling
      wrap: true,
    },
  },
});
