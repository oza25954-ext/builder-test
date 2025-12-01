"use client";

import { Box as MUIBox, BoxProps as MUIBoxProps } from "@mui/material";

export type BoxProps = MUIBoxProps;

export const Box = (props: BoxProps) => {
  return <MUIBox {...props} />;
};
