"use client";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { ReactNode } from "react";
import { pegasusTheme } from "../theme";

type PegasusThemeProviderProps = {
  children: ReactNode;
};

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
