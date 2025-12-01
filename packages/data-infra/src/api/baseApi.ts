import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { CACHE_TAG_TYPES } from "./tags";

/**
 * Base RTK Query API - 2025 Best Practices
 *
 * Features:
 * - Automatic token management from auth state
 * - Language header injection from UI state
 * - Centralized error handling
 * - Domain-agnostic configuration
 * - Next.js App Router compatible
 */

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "/api",

    prepareHeaders: (headers, { getState }) => {
      // Get token from Redux auth state
      const state = getState() as {
        auth?: { token?: string };
        ui?: { selectedLanguage?: string };
      };
      const token = state.auth?.token;

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      // Fallback: localStorage (client-side only)
      if (!token && typeof window !== "undefined") {
        const localToken = localStorage.getItem("pegasus_auth_token");
        if (localToken) {
          headers.set("Authorization", `Bearer ${localToken}`);
        }
      }

      // Default headers
      headers.set("Content-Type", "application/json");
      headers.set("Accept", "application/json");

      // Language from UI state
      const language = state.ui?.selectedLanguage || "tr";
      headers.set("Accept-Language", language);

      return headers;
    },

    credentials: "include",

    // Response validation
    validateStatus: (response) => {
      return response.status >= 200 && response.status < 300;
    },
  }),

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
