import { coverAssets } from "./coverAssets";

/**
 * Resolve a book's cover address to the images actually shown: a small one
 * for the shelf and a sharp one for the opened book. Covers stored with the
 * library are used when available; anything else (a newly imported or
 * recommended book) falls back to its original address.
 */
export function coverUrls(cover: string): { full: string; thumb: string } {
  if (!cover) return { full: "", thumb: "" };
  const stored = coverAssets[cover];
  if (stored) return stored;
  return { full: cover, thumb: cover.replace(/-L\.jpg$/, "-M.jpg") };
}
