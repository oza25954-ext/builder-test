"use client";
import { useEffect, useMemo } from "react";
import { Provider } from "react-redux";

import { makeStore, type AppStore } from "./store";

/**
 * Redux Store Provider
 *
 * Next.js App Router optimized provider.
 * Creates store instance once and preserves it.
 */

interface StoreProviderProps {
  children: React.ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  // Create store instance once using useMemo
  const store = useMemo<AppStore>(() => makeStore(), []);

  // Development: expose store for Redux DevTools
  useEffect(() => {
    if (
      process.env.NODE_ENV === "development" &&
      typeof window !== "undefined"
    ) {
      (window as unknown as { __REDUX_STORE__: AppStore }).__REDUX_STORE__ =
        store;
    }
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
