"use client";
import { useMemo } from "react";
import { Provider } from "react-redux";
import { AppStore, makeStore } from "./store";

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  // Create store instance once using useMemo
  const store = useMemo<AppStore>(() => makeStore(), []);

  return <Provider store={store}>{children}</Provider>;
};
