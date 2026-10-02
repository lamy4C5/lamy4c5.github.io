// @ts-check
// astro.config.mjs
// Astro configuration file for personal website project
// Tailwind CSS runs through PostCSS (postcss.config.js); includes Markdown support

import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://lamy4c5.github.io',
  base: '/',
  integrations: [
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
