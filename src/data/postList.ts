/**
 * postList.ts
 * Data file containing blog posts for the personal website
 * 
 * Exports an array of post objects with fields for:
 * - title, slug, description, date, tags, coverImage
 * - optional content field with markdown-like dummy content
 */

/**
 * Interface for blog post data structure
 */
export interface Post {
  title: string;           // Display title of the post
  slug: string;            // URL-friendly identifier
  description: string;     // Short summary for cards/previews
  date: string;            // ISO format date (YYYY-MM-DD)
  tags: string[];          // Categories/topics for filtering
  coverImage: string;      // Path to image (relative to /public)
  content?: string;        // Optional markdown-like content
}

/**
 * List of blog posts sorted by date (newest first)
 */
export const postList: Post[] = [
  {
    title: "Getting Started with Astro: Building Fast Websites",
    slug: "getting-started-with-astro",
    description: "Learn how to build blazing-fast websites with Astro framework and why it might be the perfect choice for your next project.",
    date: "2024-04-15",
    tags: ["post"],
    coverImage: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=2274&auto=format&fit=crop",
    content: `
# Getting Started with Astro

Astro is a new static site builder that delivers lightning-fast performance by shipping **zero JavaScript by default**. This post will guide you through:

## Why Choose Astro?

- Ship less JavaScript
- Server-first architecture
- Supports React, Vue, Svelte components
- Built-in optimizations

## Quick Start Guide

\`\`\`bash
# Create a new project
npm create astro@latest my-astro-project
cd my-astro-project
npm install
npm run dev
\`\`\`

Learn more at [astro.build](https://astro.build)
    `
  },
  {
    title: "My Journey Learning TypeScript",
    slug: "journey-learning-typescript",
    description: "Reflections on my path from JavaScript to TypeScript, the challenges I faced, and why I'll never go back to untyped code.",
    date: "2024-03-22",
    tags: ["post"],
    coverImage: "https://images.unsplash.com/photo-1599507593499-a3f7d7d97667?q=80&w=2274&auto=format&fit=crop",
    content: `
# My TypeScript Journey

After years of writing JavaScript, I finally took the plunge into TypeScript. Here's what I learned along the way.

## The Learning Curve

The first few weeks were challenging:
- Understanding type declarations
- Configuring tsconfig properly
- Dealing with type errors

## Benefits I've Found

- Fewer bugs in production
- Better developer experience
- Code documentation through types
- Improved IDE support
    `
  },
  {
    title: "5 UI Animation Techniques That Improve User Experience",
    slug: "ui-animation-techniques",
    description: "Discover five animation techniques that can significantly enhance your website's user experience without sacrificing performance.",
    date: "2024-02-10",
    tags: ["post"],
    coverImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2370&auto=format&fit=crop",
    content: `
# UI Animation Techniques

Subtle animations can drastically improve how users perceive your interface. Here are five techniques I use regularly.

## 1. Micro-interactions

Small animations that provide feedback:
- Button states
- Form validation
- Success/error states

## 2. Content Transitions

- Page transitions
- List item entrances
- Modal dialogs

## 3. Scroll-based Animations

Using intersection observers to trigger animations based on scroll position.

## 4. Performance Considerations

- Stick to transform and opacity
- Use will-change sparingly
- Test on lower-end devices
    `
  },
  {
    title: "Building a Personal Digital Garden",
    slug: "building-personal-digital-garden",
    description: "How I created my own digital garden to cultivate ideas, connect thoughts, and share my learning journey with others.",
    date: "2024-01-18",
    tags: ["post"],
    coverImage: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2370&auto=format&fit=crop",
    content: `
# Building a Digital Garden

Unlike traditional blogs, a digital garden is a place where ideas grow organically over time.

## What Is a Digital Garden?

- Non-chronological
- Work-in-progress notes
- Interconnected ideas
- Public learning

## My Setup

I use a combination of:
- Astro for the website
- MDX for content
- Custom tagging system
- Graph visualization

## Benefits of Gardening in Public

- Forces clearer thinking
- Invites conversation
- Creates unexpected connections
- Documents your learning journey
    `
  },
  {
    title: "Embracing Minimalist Design Principles",
    slug: "embracing-minimalist-design",
    description: "Why less is often more in web design, and how stripping away unnecessary elements can lead to more effective user experiences.",
    date: "2023-12-05",
    tags: ["post"],
    coverImage: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2370&auto=format&fit=crop",
    content: `
# Minimalist Design Principles

*"Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away."* — Antoine de Saint-Exupéry

## Core Principles

- Remove unnecessary elements
- Emphasize negative space
- Deliberate typography choices
- Limited color palette

## Practical Implementation

- Start with essential user flows
- Question every element
- Design mobile-first
- Focus on typography hierarchy

## Case Studies

Several examples of successful minimalist redesigns and their impact on user metrics.
    `
  },
  {
    title: "The Evolution of Frontend Development",
    slug: "evolution-of-frontend-development",
    description: "Looking back at how frontend development has changed over the past decade and what skills are crucial for today's developers.",
    date: "2023-11-14",
    tags: ["post", "coding"],
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2370&auto=format&fit=crop",
    content: `
# The Evolution of Frontend Development

From simple static HTML pages to complex single-page applications, the landscape of frontend development has undergone a tremendous transformation.

## The jQuery Era

- DOM manipulation made simple
- Cross-browser compatibility solutions
- Plugin ecosystem

## Modern Frontend Frameworks

- React, Vue, Angular, and Svelte
- Component-based architecture
- State management patterns

## The Future of Frontend

- Web Components
- Server Components
- AI-assisted coding
- Edge computing
    `
  },
  {
    title: "The Power of Tailwind CSS for Rapid Development",
    slug: "power-of-tailwind-css",
    description: "How Tailwind CSS can dramatically speed up your development workflow and why utility-first CSS is gaining popularity.",
    date: "2023-10-22",
    tags: ["post", "design"],
    coverImage: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=2370&auto=format&fit=crop",
    content: `
# The Power of Tailwind CSS

Utility-first CSS has revolutionized how I build web interfaces. Here's why I've embraced Tailwind CSS for most of my projects.

## Breaking Free from Traditional CSS

- No more naming classes
- Consistent design constraints
- Responsive design made easy

## Common Criticisms and Rebuttals

- "HTML looks messy" - Component extraction solves this
- "It's not semantic" - Separation of concerns is misunderstood
- "File size concerns" - PurgeCSS optimization

## Real-world Performance

Comparison metrics from before and after switching to Tailwind CSS.
    `
  },
  {
    title: "Creating Accessible Web Applications",
    slug: "creating-accessible-web-applications",
    description: "Practical tips and techniques for building web applications that are accessible to everyone, including people with disabilities.",
    date: "2023-09-18",
    tags: ["post", "accessibility"],
    coverImage: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?q=80&w=2274&auto=format&fit=crop",
    content: `
# Creating Accessible Web Applications

Web accessibility isn't just a nice-to-have feature—it's essential for creating truly inclusive digital experiences.

## The WCAG Guidelines

- Perceivable: Content should be presentable in different ways
- Operable: UI components must be navigable
- Understandable: Content and operation must be clear
- Robust: Content must be compatible with assistive technologies

## Common Accessibility Issues

- Insufficient color contrast
- Missing alternative text
- Keyboard navigation issues
- Lack of ARIA attributes

## Testing Accessibility

Tools and methods to evaluate your site's accessibility compliance.
    `
  },
  {
    title: "Setting Up a Modern Development Environment",
    slug: "modern-development-environment",
    description: "A comprehensive guide to configuring a productive development environment with the best tools and extensions for web development.",
    date: "2023-08-25",
    tags: ["post", "tools"],
    coverImage: "https://images.unsplash.com/photo-1497493292307-31c376b6e479?q=80&w=2371&auto=format&fit=crop",
    content: `
# Setting Up a Modern Development Environment

The right tools can significantly boost your productivity. Here's my setup for web development in 2023.

## Editor and Extensions

- VS Code as the base editor
- Essential extensions for web development
- Custom keybindings and snippets

## Terminal Setup

- Oh My Zsh configuration
- Git aliases
- Node version management

## Development Workflow

- Live reloading
- Containerized development
- Automated testing
    `
  },
  {
    title: "JavaScript Performance Optimization Techniques",
    slug: "javascript-performance-optimization",
    description: "Advanced strategies to make your JavaScript code faster, leaner, and more efficient for modern web applications.",
    date: "2023-07-19",
    tags: ["post", "coding"],
    coverImage: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=2274&auto=format&fit=crop",
    content: `
# JavaScript Performance Optimization

Performance optimization is a critical skill for building responsive web applications. Here are some techniques I've found effective.

## Memory Management

- Avoiding memory leaks
- Garbage collection considerations
- Weak references and WeakMap

## Rendering Performance

- Virtualization for long lists
- Debouncing and throttling
- Web Workers for CPU-intensive tasks

## Network Optimization

- Code splitting
- Tree shaking
- Lazy loading
    `
  },
  {
    title: "Introduction to Web Components",
    slug: "introduction-to-web-components",
    description: "A beginner's guide to Web Components: what they are, how they work, and when to use them in your projects.",
    date: "2023-06-14",
    tags: ["post", "coding"],
    coverImage: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=2274&auto=format&fit=crop",
    content: `
# Introduction to Web Components

Web Components provide a standard way to create reusable custom elements with encapsulated functionality.

## Core Technologies

- Custom Elements: Define new HTML elements
- Shadow DOM: Encapsulated DOM and styling
- HTML Templates: Declare fragments of markup

## Building Your First Component

Step-by-step guide to creating a simple but useful web component.

## Framework Integration

How to use Web Components with React, Angular, and Vue.
    `
  },
  {
    title: "The Case for Static Site Generators",
    slug: "case-for-static-site-generators",
    description: "Why static site generators like Astro, Next.js, and Gatsby are becoming the preferred choice for many web projects.",
    date: "2023-05-20",
    tags: ["post"],
    coverImage: "https://images.unsplash.com/photo-1558655146-6c222b05fce4?q=80&w=2264&auto=format&fit=crop",
    content: `
# The Case for Static Site Generators

Static sites are making a comeback, but with modern tooling and capabilities that go far beyond the static sites of the past.

## Advantages of Static Sites

- Security benefits
- Performance improvements
- Hosting simplicity
- Reduced costs

## Popular Static Site Generators

Overview of Astro, Next.js, Gatsby, and Eleventy.

## When to Use Static Sites

Use cases and scenarios where static site generators shine.
    `
  },
  {
    title: "Mastering CSS Grid Layout",
    slug: "mastering-css-grid-layout",
    description: "A comprehensive guide to using CSS Grid Layout for complex, responsive layouts with fewer media queries.",
    date: "2023-04-11",
    tags: ["post", "design"],
    coverImage: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=2370&auto=format&fit=crop",
    content: `
# Mastering CSS Grid Layout

CSS Grid Layout is a powerful tool for creating two-dimensional layouts with rows and columns.

## Grid Fundamentals

- Creating a grid container
- Defining rows and columns
- Placing items on the grid

## Advanced Grid Techniques

- Grid template areas
- Auto-fill and auto-fit
- Masonry-like layouts

## Responsive Grid Without Media Queries

Using minmax() and auto-fit/auto-fill for responsive designs.
    `
  },
  {
    title: "A Guide to React's useEffect Hook",
    slug: "guide-to-react-useeffect",
    description: "Everything you need to know about React's useEffect hook, from basic usage to advanced patterns and best practices.",
    date: "2023-03-18",
    tags: ["post", "coding"],
    coverImage: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?q=80&w=2370&auto=format&fit=crop",
    content: `
# A Guide to React's useEffect Hook

The useEffect hook is a fundamental part of React's Hooks API, but it can be tricky to master.

## The Basics of useEffect

- Component lifecycle and useEffect
- Dependencies array
- Cleanup functions

## Common useEffect Patterns

- Data fetching
- Subscriptions
- DOM manipulation

## Avoiding Common Pitfalls

- Infinite render loops
- Stale closures
- Over-fetching
    `
  },
  {
    title: "Building a Design System from Scratch",
    slug: "building-design-system",
    description: "The step-by-step process of creating a comprehensive design system for consistent UI across multiple projects.",
    date: "2023-02-25",
    tags: ["post", "design"],
    coverImage: "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=2336&auto=format&fit=crop",
    content: `
# Building a Design System from Scratch

A well-crafted design system can dramatically improve consistency and development speed across projects.

## Key Components of a Design System

- Design tokens
- Core components
- Pattern library
- Documentation

## Implementation Process

- Auditing existing designs
- Creating a component inventory
- Defining design tokens
- Building the component library

## Maintenance and Evolution

Strategies to keep your design system relevant and up-to-date.
    `
  },
  {
    title: "Exploring WebAssembly for Web Developers",
    slug: "exploring-webassembly",
    description: "An introduction to WebAssembly and how it can be used to bring high-performance code to the web platform.",
    date: "2023-01-12",
    tags: ["post", "coding"],
    coverImage: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=2369&auto=format&fit=crop",
    content: `
# Exploring WebAssembly for Web Developers

WebAssembly (Wasm) enables near-native performance for web applications by allowing languages other than JavaScript to run in the browser.

## What is WebAssembly?

- Core concepts and benefits
- The relationship with JavaScript
- Use cases and limitations

## Getting Started with WebAssembly

- Tools and languages that compile to Wasm
- Setting up a basic Rust to Wasm project
- Integrating Wasm modules with JavaScript

## Real-world Applications

Examples of WebAssembly being used in production.
    `
  }
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); 