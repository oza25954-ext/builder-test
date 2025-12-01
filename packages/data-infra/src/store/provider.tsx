"use client";
import { useRef } from "react";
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
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    // Create store instance once
    storeRef.current = makeStore();

    // Development: expose store for Redux DevTools
    if (
      process.env.NODE_ENV === "development" &&
      typeof window !== "undefined"
    ) {
      // eslint-disable-next-line react-hooks/immutability
      (window as unknown as { __REDUX_STORE__: AppStore }).__REDUX_STORE__ =
        storeRef.current;
    }
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
