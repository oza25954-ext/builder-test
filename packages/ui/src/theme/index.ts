import { createTheme, ThemeOptions } from "@mui/material/styles";
import { palette } from "./palette";
import { typography } from "./typography";
import { components } from "./components";

const baseOptions: ThemeOptions = {
  palette,
  typography,
  components,
};

export const pegasusTheme = createTheme(baseOptions);
