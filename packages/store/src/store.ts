import { configureStore } from "@reduxjs/toolkit";

import { profileReducer } from "@pegasus/domain-profile";
import { baseApi } from "@pegasus/services";

export const createAppStore = () =>
  configureStore({
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      profile: profileReducer,
    },
  });

export type AppDispatch = AppStore["dispatch"];
export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore["getState"]>;
