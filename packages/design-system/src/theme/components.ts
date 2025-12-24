import { type Components, type Theme } from "@mui/material/styles";

export const components: Components<Omit<Theme, "components">> = {
  MuiTextField: {
    defaultProps: {
      size: "small",
      variant: "outlined",
    },
  },
};
