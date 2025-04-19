# Content Directory

This directory contains structured content for the website, organized into collections. Content is written in Markdown format with frontmatter, which is automatically processed by Astro's Content Collections.

## Content Collections

### `/posts`

Blog posts written in Markdown format. Each post must include the following frontmatter fields:

```md
---
title: "Post Title Here"
description: "A brief description of the post"
date: "YYYY-MM-DD"
tags: ["tag1", "tag2"]
coverImage: "/path/to/image.jpg"
draft: false  # Optional, set to true to hide from production
---

# Content starts here...
```

### Frontmatter Reference

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | String | Yes | The post title |
| `description` | String | Yes | A brief summary of the post |
| `date` | String | Yes | Publication date in YYYY-MM-DD format |
| `tags` | Array | Yes | List of tag strings for categorization |
| `coverImage` | String | Yes | URL or path to the post's featured image |
| `draft` | Boolean | No | Set to `true` to hide in production (default: `false`) |

## Writing Posts

1. Create a new `.md` file in the `/posts` directory
2. Add the required frontmatter at the top
3. Write your post content in Markdown format
4. Save the file - the slug will be generated from the filename

## Markdown Features

* Standard Markdown syntax is supported
* Code blocks with syntax highlighting
* Headings, lists, links, images, etc.
* HTML can be embedded if needed

For more information, see the [Astro Content Collections documentation](https://docs.astro.build/en/guides/content-collections/). 