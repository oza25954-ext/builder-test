import { createSelector } from "@reduxjs/toolkit";

import { type ProfileState } from "./profileSlice";

/**
 * Note: These selectors assume the slice is registered under the 'profile' key in the root store.
 */
export interface RootStateWithProfile {
  profile: ProfileState;
}

const selectProfileState = (state: RootStateWithProfile) => state.profile;

/**
 * Example Selector: Returns points synced from the API.
 */
export const selectCachedPoints = createSelector(
  [selectProfileState],
  (profile: ProfileState) => profile.cachedPoints,
);
