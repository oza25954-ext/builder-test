import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { CACHE_TAG_TYPES } from "./tags";

/**
 * Base RTK Query API - Standalone Server State Management
 *
 * Features:
 * - Automatic token management from localStorage
 * - Language header injection (default: tr)
 * - Centralized error handling
 * - Domain-agnostic configuration
 * - Next.js App Router compatible
 */

const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "/local/mw",

  prepareHeaders: (headers) => {
    // Default headers
    headers.set("Content-Type", "application/json");
    headers.set("Accept", "application/json, text/plain, */*");
    headers.set("Cache-Control", "no-cache, no-store, must-revalidate");
    headers.set("X-Requested-With", "XMLHttpRequest");

    // Mimic legacy header if present in their request
    headers.set("Access-Control-Allow-Origin", "*");
    headers.set("X-Platform", "web");

    // Language header (default: tr, can be overridden by domains)
    const language =
      (typeof window !== "undefined" &&
        localStorage.getItem("pegasus_language")) ||
      "tr";
    headers.set("Accept-Language", language);

    return headers;
  },

  credentials: "include",

  // Response validation
  validateStatus: (response) => {
    return response.status >= 200 && response.status < 300;
  },
});

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery: async (args, api, extraOptions) => {
    const baseQueryResult = await rawBaseQuery(args, api, extraOptions);

    // Centralized error handling
    if (baseQueryResult.error) {
      const error = baseQueryResult.error;
      const endpoint = typeof args === "string" ? args : args.url || "unknown";

      // Handle 401 Unauthorized
      if (error.status === 401) {
        if (process.env.NODE_ENV === "development") {
          console.warn("Unauthorized request - session may be expired", {
            endpoint,
          });
        }
      }

      // Handle 403 Forbidden
      if (error.status === 403) {
        if (process.env.NODE_ENV === "development") {
          console.warn("Forbidden request - insufficient permissions", {
            endpoint,
          });
        }
      }

      // Handle 500+ Server errors
      if (
        error.status &&
        typeof error.status === "number" &&
        error.status >= 500
      ) {
        if (process.env.NODE_ENV === "development") {
          console.error("Server error occurred", {
            status: error.status,
            endpoint,
            error,
          });
        }
      }
    }

    return baseQueryResult;
  },

  // Global cache tags for cross-domain invalidation
  tagTypes: CACHE_TAG_TYPES,

  // Endpoints injected by domains via injectEndpoints
  endpoints: () => ({}),

  // 2025 Best Practices for caching
  refetchOnReconnect: true,
  refetchOnFocus: false,
  refetchOnMountOrArgChange: 60, // 60 second cache
  keepUnusedDataFor: 300, // 5 minutes unused data retention
});

// Export for domain usage
export const {
  middleware: apiMiddleware,
  reducerPath: apiReducerPath,
  reducer: apiReducer,
  util: apiUtil,
} = baseApi;
