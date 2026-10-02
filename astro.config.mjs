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
      // Light code blocks on paper, dark ones in dark mode
      // (the switch happens in src/styles/global.css)
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      // Enable word wrap to prevent horizontal scrolling
      wrap: true,
    },
  },
});
