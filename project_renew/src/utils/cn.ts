/**
 * cn.ts
 * Utility for conditionally joining Tailwind CSS classes
 * 
 * Uses clsx and tailwind-merge to handle conditional class application
 * and proper merging of Tailwind utility classes
 */

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines multiple class values into a single string and merges Tailwind classes properly
 * @param inputs - Class values to be combined (strings, objects, arrays)
 * @returns A single string of merged classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
} 