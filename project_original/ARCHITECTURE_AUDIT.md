# 🏗️ Project Architecture Audit

After analyzing the codebase, I have identified a few architectural inconsistencies and potential issues. Overall, the project structure is clean (Astro + React + Tailwind), but there is a significant **Data Management** issue that needs attention.

## 🚨 Critical Issues

### 1. Stranded Content (Data Fragmentation)
**Severity: High**

- **The Problem**: You have **15 rich blog posts** hardcoded in `src/data/postList.ts`, but the website's blog system (`src/pages/posts.astro`) is configured to read from **Content Collections** (`src/content/posts/`).
- **The Result**: currently, `src/content/posts/` only contains **2 files**. This means **13 of your blog posts are invisible** on the actual website.
- **Fix Required**: You need to migrate the content from `postList.ts` into individual `.md` or `.mdx` files inside `src/content/posts/`.

### 2. Type Dependency Confusion
**Severity: Medium**

- **The Problem**: The utility file `src/utils/blogUtils.ts` imports TypeScript interfaces from the legacy data file (`src/data/postList.ts`).
- **Why it's bad**: Even if you switch fully to Content Collections (which generate their own types), your codebase still depends on the old file for type definitions.
- **Fix Required**: Define types in `src/content/config.ts` or a dedicated `types.ts` file, and decouple the system from `postList.ts`.

## ⚠️ Minor Observations

### 3. UI Component Implementation
**Severity: Low**

- **Observation**: The `package.json` includes `shadcn-ui` as a dependency, but components like `src/components/ui/button.astro` are manually implemented Astro components, not React components wrapped in Shadcn's structure.
- **Impact**: This isn't a "bug", but it might be confusing for future maintenance. If you want to use actual Shadcn React components (for interactivity), they should be `.tsx` files. If you prefer Astro components for performance (zero JS), the current approach is better, but the dependency might be unnecessary.

### 4. Empty API Directory
**Severity: Low**

- **Observation**: `src/pages/api/` exists but is empty.
- **Action**: If you don't plan to have server-side API endpoints, this directory can be removed to keep the project clean.

## 📋 Recommended Action Plan

1.  **Migrate Content**: Run a script or manually move all posts from `src/data/postList.ts` to `src/content/posts/*.md`.
2.  **Clean Up**: Once migrated, delete `src/data/postList.ts`.
3.  **Refactor Types**: Update `src/utils/blogUtils.ts` to use Astro's `CollectionEntry<'posts'>` type instead of the custom `Post` interface.

This will align your project with Astro's best practices and ensure all your content is visible.

