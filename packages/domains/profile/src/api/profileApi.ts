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
      providesTags: [{ id: "OVERALL", type: CACHE_TAGS.PROFILE }],

      query: () => "/profile/overall",
    }),
  }),
});

// Auto-generated hooks
export const { useGetProfileOverallQuery } = profileApi;
