import { baseApi, CACHE_TAGS } from "@pegasus/data-access";

import type { UserProfile } from "../models/UserProfile";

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
    // GET /api/profile
    getProfile: builder.query<UserProfile, void>({
      query: () => "/profile",

      providesTags: [{ type: CACHE_TAGS.PROFILE, id: "CURRENT" }],
    }),

    // PUT /api/profile
    updateProfile: builder.mutation<UserProfile, Partial<UserProfile>>({
      query: (profile) => ({
        url: "/profile",
        method: "PUT",
        body: profile,
      }),

      invalidatesTags: [{ type: CACHE_TAGS.PROFILE, id: "CURRENT" }],

      // Optimistic update
      onQueryStarted: async (patch, { dispatch, queryFulfilled }) => {
        const patchResult = dispatch(
          profileApi.util.updateQueryData("getProfile", undefined, (draft) => {
            Object.assign(draft, patch);
          }),
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
});

// Auto-generated hooks
export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useLazyGetProfileQuery,
} = profileApi;
