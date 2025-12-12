"use client";
import { useMemo } from "react";
import { Provider } from "react-redux";
import { AppStore, createAppStore } from "./store";

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  // Create store instance once using useMemo
  const store = useMemo<AppStore>(() => createAppStore(), []);

  return <Provider store={store}>{children}</Provider>;
};
