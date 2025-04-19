# Data Directory

This directory contains JSON data files used by various API endpoints in the application.

## JSON Files

### `postLikes.json`
- **Structure**: `{ "postLikes": {}, "userLikes": {} }`
- **Used by**: `src/pages/api/post-likes.ts`
- **Purpose**: Stores post like counts and user like history

### `postComments.json`
- **Structure**: `{}`
- **Used by**: `src/pages/api/post-comments.ts`
- **Purpose**: Stores simple comments organized by post slug
- **Format**: Keys are post slugs, values are arrays of comments

### `userComments.json` (formerly comments.json)
- **Structure**: `{ "comments": [] }`
- **Used by**: `src/pages/api/comments.ts`
- **Purpose**: Stores advanced comments with user information, likes, and replies

## File Format Guidelines

1. Always maintain the expected structure of each file
2. Do not manually edit these files unless absolutely necessary
3. If a file becomes corrupted, restore it to its base structure shown above 