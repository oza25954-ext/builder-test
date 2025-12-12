"use client";

import React, { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { Reducer } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { createAppStore } from "./store";

interface StoreProviderProps {
  children: React.ReactNode;
  domainReducers?: Record<string, Reducer>;
}

export const StoreProvider = ({
  children,
  domainReducers = {},
}: StoreProviderProps) => {
  const [store] = useState(() => createAppStore(domainReducers));

  useEffect(() => {
    // RTK Query listeners
    return setupListeners(store.dispatch);
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
};
