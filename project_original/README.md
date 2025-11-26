# Personal Website - Astro Project

This repository contains the source code for my personal website, built with [Astro](https://astro.build/), [React](https://react.dev/), and [Tailwind CSS](https://tailwindcss.com/).

## 🚀 Tech Stack

- **Framework**: [Astro v5](https://astro.build/) - A web framework for content-driven websites.
- **UI Library**: React - Used for interactive components.
- **Styling**: Tailwind CSS - Utility-first CSS framework.
- **Content**: MDX - Markdown with JSX support for rich content.
- **Animation**: Framer Motion & Custom Tailwind animations.
- **UI Components**: Shadcn UI (compatible structure), accessible components.

## 🛠️ Prerequisites

- **Node.js**: v18.17.1 or higher (v20+ recommended).
- **npm**: Comes with Node.js.

## 📦 Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/lamy4c5/lamy4c5.github.io.git
   cd lamy4c5.github.io
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## 🏃‍♂️ Running the Project

### Development Server
To start the local development server with hot reloading:

```bash
npm run dev
```
Open your browser and visit [http://localhost:4321](http://localhost:4321) to see the site.

### Production Build
To build the site for production (outputs to `dist/` folder):

```bash
npm run build
```

### Preview Production Build
To preview the production build locally:

```bash
npm run preview
```

## 📂 Project Structure

```text
src/
├── components/       # Reusable UI components (Layouts, Cards, Buttons)
├── content/          # Content Collections (Markdown/MDX files)
│   └── posts/        # Blog posts go here
├── layouts/          # Page layouts (BaseLayout, PostLayout)
├── pages/            # File-based routing (index.astro, about.astro, etc.)
├── styles/           # Global styles (global.css)
└── utils/            # Helper functions (formatting, CN utility)
```

## 📝 Managing Content

### Adding a New Blog Post
1. Create a new `.md` or `.mdx` file in `src/content/posts/`.
2. Add the required frontmatter at the top of the file:

```markdown
---
title: "Your Post Title"
description: "A brief summary of the post."
date: "2023-10-27"
tags: ["astro", "learning"]
coverImage: "/images/your-cover-image.jpg"
draft: false
---

Your content goes here...
```

### Static Assets
- Images and static files are stored in `public/`.
- Reference them relative to root (e.g., `/images/background.jpg`).

## 🎨 Customization

- **Tailwind Config**: Edit `tailwind.config.js` to customize colors, fonts, and animations.
- **Astro Config**: Edit `astro.config.mjs` for integrations and build settings.

