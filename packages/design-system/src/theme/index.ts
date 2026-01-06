"use client";

import { createTheme, type ThemeOptions } from "@mui/material/styles";

import { components } from "./components";
import { palette } from "./palette";
import { typography } from "./typography";

const baseOptions: ThemeOptions = {
  components,
  palette,
  typography,
};

export const pegasusTheme = createTheme(baseOptions);

export { components } from "./components";
export { palette } from "./palette";
export { typography } from "./typography";
