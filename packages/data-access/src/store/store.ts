import { configureStore } from "@reduxjs/toolkit";

import { baseApi } from "../api/baseApi";

/**
 * Redux Store Factory
 *
 * Next.js App Router pattern: create new store instance per request.
 * Store only contains RTK Query API for server state management.
 */

export const makeStore = () => {
  return configureStore({
    reducer: {
      // RTK Query API reducer
      [baseApi.reducerPath]: baseApi.reducer,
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
