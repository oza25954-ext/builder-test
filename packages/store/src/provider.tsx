"use client";

import { type Reducer } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import React, { useEffect, useState } from "react";
import { Provider } from "react-redux";

import { createAppStore } from "./store";

interface ReduxStoreProviderProps {
  children: React.ReactNode;
  domainReducers?: Record<string, Reducer>;
}

export const ReduxStoreProvider = ({
  children,
  domainReducers = {},
}: ReduxStoreProviderProps) => {
  const [store] = useState(() => createAppStore(domainReducers));

  useEffect(() => {
    // RTK Query listeners
    return setupListeners(store.dispatch);
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
};
