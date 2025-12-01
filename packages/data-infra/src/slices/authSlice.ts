import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/**
 * Auth Slice - Global Authentication State
 *
 * Manages user authentication across all domains.
 * Token is used in baseApi for automatic header injection.
 */

interface AuthState {
  isAuthenticated: boolean;
  user: {
    id: string;
    email: string;
    name: string;
  } | null;
  token: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: AuthState["user"]; token: string }>,
    ) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;

      // Persist to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("pegasus_auth_token", action.payload.token);
      }
    },

    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;

      // Clear localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("pegasus_auth_token");
      }
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

// Selectors
export const selectCurrentUser = (state: { auth: AuthState }) =>
  state.auth.user;
export const selectIsAuthenticated = (state: { auth: AuthState }) =>
  state.auth.isAuthenticated;
export const selectAuthToken = (state: { auth: AuthState }) => state.auth.token;
