import { createTheme, ThemeOptions } from "@mui/material/styles";

import { components } from "./components";
import { palette } from "./palette";
import { typography } from "./typography";

export { components, palette, typography };

const baseOptions: ThemeOptions = {
  palette,
  typography,
  components,
};

export const pegasusTheme = createTheme(baseOptions);
