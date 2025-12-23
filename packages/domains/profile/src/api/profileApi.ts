import { baseApi, CACHE_TAGS } from "@pegasus/services";

import type { ProfileOverall } from "../models/ProfileOverall";

/**
 * Profile API - RTK Query Endpoints
 *
 * Domain-specific endpoints injected into baseApi.
 * Features:
 * - Optimistic updates
 * - Cross-domain invalidation support
 */

export const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /api/profile/overall
    getProfileOverall: builder.query<ProfileOverall, void>({
      query: () => "/profile/overall",

      providesTags: [{ type: CACHE_TAGS.PROFILE, id: "OVERALL" }],
    }),
  }),
});

// Auto-generated hooks
export const { useGetProfileOverallQuery } = profileApi;
