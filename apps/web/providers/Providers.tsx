"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { type ReactNode } from "react";

import { PegasusThemeProvider, SnackbarProvider } from "@pegasus/design-system";

import { LanguageSync } from "../components/LanguageSync";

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
          <StoreProvider>
            <LanguageSync />
            {children}
          </StoreProvider>
        </SnackbarProvider>
      </PegasusThemeProvider>
    </AppRouterCacheProvider>
  );
};
