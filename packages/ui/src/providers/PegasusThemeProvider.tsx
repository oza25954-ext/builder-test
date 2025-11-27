"use client";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { ReactNode } from "react";
import { pegasusTheme } from "../theme";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

type PegasusThemeProviderProps = {
  children: ReactNode;
};

export const PegasusThemeProvider = ({
  children,
}: PegasusThemeProviderProps) => {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={pegasusTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
};
