/**
 * RTK Query Cache Tags
 *
 * Centralized cache tag definitions for cross-domain invalidation.
 * All domains use these tags for consistent cache management.
 */

export const CACHE_TAGS = {
  // Profile Domain
  PROFILE: "Profile",
} as const;

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];

// Tag types array for baseApi
export const CACHE_TAG_TYPES = Object.values(CACHE_TAGS);
