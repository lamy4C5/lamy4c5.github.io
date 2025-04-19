// tailwind.config.js
// Tailwind CSS configuration for Astro project
// Customize theme colors, fonts, and breakpoints in the theme section below

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      // Add custom colors here, e.g.:
      // colors: { primary: '#1DA1F2' },
      // Add custom font families here, e.g.:
      // fontFamily: { sans: ['Inter', 'sans-serif'] },
      // Add custom breakpoints here, e.g.:
      // screens: { 'xs': '480px', ... }
      
      // Add transition support for color changes
      transitionProperty: {
        'colors': 'color, background-color, border-color, text-decoration-color, fill, stroke',
      },
      
      // Animation support for Magic UI and Aceternity UI
      animation: {
        'spotlight': 'spotlight 2s ease .75s 1 forwards',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 4s linear infinite',
        'fade-in': 'fadeIn .5s ease-in-out',
      },
      keyframes: {
        spotlight: {
          '0%': { opacity: 0, transform: 'translate(-72%, -62%) scale(0.5)' },
          '100%': { opacity: 1, transform: 'translate(-50%,-40%) scale(1)' },
        },
        shimmer: {
          from: { backgroundPosition: '0 0' },
          to: { backgroundPosition: '-200% 0' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '100ch', // Wider content than default
            color: 'inherit',
            a: {
              color: 'inherit',
              textDecoration: 'underline',
              fontWeight: '500',
            },
            // Add more typography customizations as needed
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    // No longer needed: require('@tailwindcss/line-clamp'),
  ],
};