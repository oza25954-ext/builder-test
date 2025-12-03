/**
 * Safe localStorage utilities for SSR compatibility
 *
 * All methods automatically check for window availability
 * to prevent SSR errors in Next.js.
 */

/**
 * Safely get an item from localStorage
 */
export const getStorageItem = (key: string): string | null => {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

/**
 * Safely set an item in localStorage
 */
export const setStorageItem = (key: string, value: string): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // Silently fail if localStorage is unavailable
  }
};

/**
 * Safely remove an item from localStorage
 */
export const removeStorageItem = (key: string): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(key);
  } catch {
    // Silently fail if localStorage is unavailable
  }
};
