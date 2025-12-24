import { configureStore, type Reducer } from "@reduxjs/toolkit";

import { baseApi } from "@pegasus/services";

// We allow injecting domain reducers to avoid circular dependencies
// where 'store' depends on 'domain' and 'domain' depends on 'store'.
export const createAppStore = (domainReducers: Record<string, Reducer> = {}) =>
  configureStore({
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
    reducer: {
      ...domainReducers,
      [baseApi.reducerPath]: baseApi.reducer,
    },
  });

export type AppDispatch = AppStore["dispatch"];
export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore["getState"]>;
