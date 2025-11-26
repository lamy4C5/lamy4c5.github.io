# Project Renew

This directory contains a refactored and aligned version of the personal website project.

## Key Changes

### 1. Architecture Cleanup
- **Content Collections**: Fully migrated blog posts from hardcoded data to `src/content/posts/*.md`.
- **Pagination**: Implemented native Astro pagination in `src/pages/posts/[...page].astro`.
- **Removed Dead Code**: Deleted unused `src/data/postList.ts` and empty `src/pages/api` directory.

### 2. Naming Conventions
- **Components**: Enforced PascalCase for all component filenames (e.g., `Button.astro`, `PostCard.astro`).
- **Variables**: Aligned variable naming to camelCase throughout components.
- **Types**: Centralized content types via `astro:content`.

### 3. Structure
- `src/content/`: Source of truth for markdown content.
- `src/components/`: Reusable UI components.
- `src/layouts/`: Page wrappers.
- `src/pages/`: Route definitions.
- `src/utils/`: Helper functions.

## Usage

This directory is a complete Astro project. You can run it independently:

```bash
cd project_renew
npm install
npm run dev
```

