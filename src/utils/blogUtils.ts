/**
 * blogUtils.ts
 * Utility functions for static blog functionality
 */

import type { Post } from '../data/postList';

/**
 * Formats a date string into a human-readable format
 * @param dateString - ISO format date string
 * @returns Formatted date string
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * Creates a URL for a post based on its slug
 * @param slug - post slug identifier
 * @returns full URL to the post
 */
export function getPostUrl(slug: string): string {
  return `/posts/${slug}`;
} 