"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { PegasusThemeProvider, SnackbarProvider } from "@pegasus/design-system";
import { ReactNode } from "react";
import { StoreProvider } from "./StoreProvider";

type ProvidersProps = {
  children: ReactNode;
};

/**
 * Next.js App Router providers wrapper
 * Combines AppRouterCacheProvider and PegasusThemeProvider
 */
export const Providers = ({ children }: ProvidersProps) => {
  return (
    <AppRouterCacheProvider>
      <PegasusThemeProvider>
        <SnackbarProvider>
          <StoreProvider>{children}</StoreProvider>
        </SnackbarProvider>
      </PegasusThemeProvider>
    </AppRouterCacheProvider>
  );
};
