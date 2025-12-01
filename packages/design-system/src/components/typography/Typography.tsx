"use client";

import {
  Typography as MUITypography,
  TypographyProps as MUITypographyProps,
} from "@mui/material";

export type TypographyProps = MUITypographyProps;

export const Typography = (props: TypographyProps) => {
  return <MUITypography {...props} />;
};
