// tailwind.config.js
// Tailwind CSS configuration for Astro project
// "Studio minimal" theme: Geist type, ink-on-paper palette.
// Semantic colors (paper, surface, ink, muted, line) read CSS variables
// defined in src/styles/global.css, so they switch automatically in dark mode.

const colors = require('tailwindcss/colors');
const defaultTheme = require('tailwindcss/defaultTheme');

// Lets semantic colors support opacity modifiers, e.g. bg-paper/80
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        paper: token('paper'),
        surface: token('surface'),
        ink: token('ink'),
        muted: token('muted'),
        line: token('line'),
        // Warm neutrals everywhere a plain gray-* class is still used
        gray: colors.stone,
      },
      fontFamily: {
        sans: ['Geist', ...defaultTheme.fontFamily.sans],
        mono: ['"Geist Mono"', ...defaultTheme.fontFamily.mono],
      },
      animation: {
        'fade-in': 'fadeIn .5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            '--tw-prose-body': 'rgb(var(--ink) / 0.86)',
            '--tw-prose-headings': 'rgb(var(--ink))',
            '--tw-prose-lead': 'rgb(var(--muted))',
            '--tw-prose-links': 'rgb(var(--ink))',
            '--tw-prose-bold': 'rgb(var(--ink))',
            '--tw-prose-counters': 'rgb(var(--muted))',
            '--tw-prose-bullets': 'rgb(var(--muted) / 0.6)',
            '--tw-prose-hr': 'rgb(var(--line))',
            '--tw-prose-quotes': 'rgb(var(--ink))',
            '--tw-prose-quote-borders': 'rgb(var(--ink))',
            '--tw-prose-captions': 'rgb(var(--muted))',
            '--tw-prose-code': 'rgb(var(--ink))',
            '--tw-prose-pre-code': 'rgb(var(--ink))',
            '--tw-prose-pre-bg': 'rgb(var(--surface))',
            '--tw-prose-th-borders': 'rgb(var(--line))',
            '--tw-prose-td-borders': 'rgb(var(--line))',
            a: {
              fontWeight: '500',
              textDecorationColor: 'rgb(var(--muted) / 0.5)',
              textUnderlineOffset: '3px',
              '&:hover': { textDecorationColor: 'rgb(var(--ink))' },
            },
            'h1, h2, h3, h4': { fontWeight: '600', letterSpacing: '-0.02em' },
            blockquote: { fontStyle: 'normal', fontWeight: '400', borderLeftWidth: '2px' },
            'blockquote p:first-of-type::before': { content: 'none' },
            'blockquote p:last-of-type::after': { content: 'none' },
            code: { fontWeight: '400' },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
