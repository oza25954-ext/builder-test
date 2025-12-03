import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { setStorageItem, removeStorageItem } from "../utils/storage";

/**
 * Auth State Store
 *
 * Manages user authentication state using Zustand.
 * Persists token to localStorage automatically.
 * Includes DevTools support for debugging.
 */

export interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;

  // Actions
  setCredentials: (user: User, token: string) => void;
  logout: () => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        isAuthenticated: false,
        user: null,
        token: null,

        setCredentials: (user, token) => {
          set(
            {
              isAuthenticated: true,
              user,
              token,
            },
            false,
            "setCredentials",
          );
          // Also set token in localStorage for data-access compatibility
          setStorageItem("pegasus_auth_token", token);
        },

        logout: () => {
          set(
            {
              isAuthenticated: false,
              user: null,
              token: null,
            },
            false,
            "logout",
          );
          // Clear token from localStorage
          removeStorageItem("pegasus_auth_token");
        },

        clearAuth: () => {
          set(
            {
              isAuthenticated: false,
              user: null,
              token: null,
            },
            false,
            "clearAuth",
          );
          // Clear token from localStorage
          removeStorageItem("pegasus_auth_token");
        },
      }),
      {
        name: "pegasus-auth-storage",
        partialize: (state) => ({
          token: state.token,
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      },
    ),
    {
      name: "AuthStore",
      enabled: process.env.NODE_ENV === "development",
    },
  ),
);

// Selectors (for convenience)
export const useIsAuthenticated = () =>
  useAuthStore((state) => state.isAuthenticated);
export const useCurrentUser = () => useAuthStore((state) => state.user);
export const useAuthToken = () => useAuthStore((state) => state.token);
