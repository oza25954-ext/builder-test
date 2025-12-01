import { configureStore } from "@reduxjs/toolkit";

import { baseApi } from "../api/baseApi";
import { authSlice } from "../slices/authSlice";
import { uiSlice } from "../slices/uiSlice";

/**
 * Redux Store Factory
 *
 * Next.js App Router pattern: create new store instance per request.
 * Store combines RTK Query API + global state slices.
 */

export const makeStore = () => {
  return configureStore({
    reducer: {
      // RTK Query API reducer
      [baseApi.reducerPath]: baseApi.reducer,

      // Global state slices
      auth: authSlice.reducer,
      ui: uiSlice.reducer,
    },

    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        // Next.js App Router compatibility
        serializableCheck: {
          ignoredActions: [
            // RTK Query actions
            "api/executeQuery/fulfilled",
            "api/executeMutation/fulfilled",
          ],
        },
      }).concat(baseApi.middleware),

    devTools: process.env.NODE_ENV !== "production",
  });
};

// Store types for type-safe hooks
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
