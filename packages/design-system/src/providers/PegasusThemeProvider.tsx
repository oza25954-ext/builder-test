"use client";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { type ReactNode } from "react";

import { pegasusTheme } from "../theme";

type PegasusThemeProviderProps = {
  children: ReactNode;
};

/**
 * Generic Pegasus Theme Provider
 *
 * Framework-agnostic theme provider for Pegasus design system.
 * For Next.js App Router, use PegasusThemeProviderNextjs wrapper.
 */
export const PegasusThemeProvider = ({
  children,
}: PegasusThemeProviderProps) => {
  return (
    <ThemeProvider theme={pegasusTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
