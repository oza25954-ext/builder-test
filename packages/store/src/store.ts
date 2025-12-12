import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@pegasus/services";
import { rootReducer } from "./rootReducer";
import { listenerMiddleware } from "./listeners";

export const createAppStore = () =>
  configureStore({
    reducer: {
      ...rootReducer,
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefault) =>
      getDefault()
        .prepend(listenerMiddleware.middleware)
        .concat(baseApi.middleware),
  });

export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
