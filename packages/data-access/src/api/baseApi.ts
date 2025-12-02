import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { logger } from "../utils/logger";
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

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery: async (args, api, extraOptions) => {
    const baseQueryResult = await fetchBaseQuery({
      baseUrl: process.env.NEXT_PUBLIC_API_URL || "/api",

      prepareHeaders: (headers) => {
        // Token from localStorage (client-side only)
        if (typeof window !== "undefined") {
          const localToken = localStorage.getItem("pegasus_auth_token");
          if (localToken) {
            headers.set("Authorization", `Bearer ${localToken}`);
          }
        }

        // Default headers
        headers.set("Content-Type", "application/json");
        headers.set("Accept", "application/json");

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
    })(args, api, extraOptions);

    // Centralized error handling
    if (baseQueryResult.error) {
      const error = baseQueryResult.error;

      // Log error using centralized logger
      logger.error("RTK Query request failed", error, {
        status: error.status,
        data: error.data,
        endpoint: typeof args === "string" ? args : args.url || "unknown",
      });

      // Handle 401 Unauthorized
      if (error.status === 401) {
        logger.warn("Unauthorized request - token may be invalid", {
          endpoint: typeof args === "string" ? args : args.url,
        });
        // Note: Can clear token from localStorage if needed
        if (typeof window !== "undefined") {
          localStorage.removeItem("pegasus_auth_token");
        }
      }

      // Handle 403 Forbidden
      if (error.status === 403) {
        logger.warn("Forbidden request - insufficient permissions", {
          endpoint: typeof args === "string" ? args : args.url,
        });
      }

      // Handle 500+ Server errors
      if (
        error.status &&
        typeof error.status === "number" &&
        error.status >= 500
      ) {
        logger.error("Server error occurred", error, {
          status: error.status,
          endpoint: typeof args === "string" ? args : args.url,
        });
        // Could trigger global error notification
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
