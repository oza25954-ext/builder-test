"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { PegasusThemeProvider } from "@pegasus/design-system";
import { ReactNode } from "react";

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
      <PegasusThemeProvider>{children}</PegasusThemeProvider>
    </AppRouterCacheProvider>
  );
};
