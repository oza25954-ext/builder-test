import { createSlice } from "@reduxjs/toolkit";

import { profileApi } from "../api/profileApi";

export interface ProfileState {
  cachedPoints: number;
}

const initialState: ProfileState = {
  cachedPoints: 0,
};

/**
 * Profile Domain Slice
 *
 * Example of a slice that reacts to API actions (extraReducers).
 * This pattern is useful for syncing server data to client state for global access.
 */
export const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addMatcher(
      profileApi.endpoints.getProfileOverall.matchFulfilled,
      (state, { payload }) => {
        // Example: Syncing a specific value from the overall API response to local state
        state.cachedPoints = payload.memberCardDetailResponse.totalPoints;
      },
    );
  },
});

export default profileSlice.reducer;
