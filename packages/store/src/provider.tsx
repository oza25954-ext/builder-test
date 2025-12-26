"use client";

import { setupListeners } from "@reduxjs/toolkit/query";
import React, { useEffect, useState } from "react";
import { Provider } from "react-redux";

import { createAppStore } from "./store";

interface ReduxStoreProviderProps {
  children: React.ReactNode;
}

export const ReduxStoreProvider = ({ children }: ReduxStoreProviderProps) => {
  const [store] = useState(() => createAppStore());

  useEffect(() => {
    // RTK Query listeners
    return setupListeners(store.dispatch);
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
};
