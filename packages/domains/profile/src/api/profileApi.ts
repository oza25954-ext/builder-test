import { baseApi, CACHE_TAGS } from "@pegasus/data-access";

import type { UserProfile, ProfileSettings } from "../models/UserProfile";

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
      async onQueryStarted(patch, { dispatch, queryFulfilled }) {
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

    // GET /api/profile/settings
    getSettings: builder.query<ProfileSettings, void>({
      query: () => "/profile/settings",

      providesTags: [{ type: CACHE_TAGS.PROFILE_SETTINGS, id: "CURRENT" }],
    }),

    // PUT /api/profile/settings
    updateSettings: builder.mutation<ProfileSettings, Partial<ProfileSettings>>(
      {
        query: (settings) => ({
          url: "/profile/settings",
          method: "PUT",
          body: settings,
        }),

        invalidatesTags: [{ type: CACHE_TAGS.PROFILE_SETTINGS, id: "CURRENT" }],

        // Optimistic update
        async onQueryStarted(patch, { dispatch, queryFulfilled }) {
          const patchResult = dispatch(
            profileApi.util.updateQueryData(
              "getSettings",
              undefined,
              (draft) => {
                Object.assign(draft, patch);
              },
            ),
          );

          try {
            await queryFulfilled;
          } catch {
            patchResult.undo();
          }
        },
      },
    ),
  }),
});

// Auto-generated hooks
export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useLazyGetProfileQuery,
  useLazyGetSettingsQuery,
} = profileApi;
