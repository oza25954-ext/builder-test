import {
  Typography as MUITypography,
  type TypographyProps as MUITypographyProps,
} from "@mui/material";

export type TypographyProps = MUITypographyProps;

export const Typography = (props: TypographyProps) => {
  return <MUITypography {...props} />;
};
