import { configureStore } from "@reduxjs/toolkit";

import { baseApi } from "../api/baseApi";

/**
 * Redux Store Factory
 *
 * Minimal store for RTK Query only.
 * Next.js App Router pattern: create new store instance per request.
 */

export const makeStore = () => {
  return configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
    devTools: process.env.NODE_ENV !== "production",
  });
};

// Store type for Provider
export type AppStore = ReturnType<typeof makeStore>;
