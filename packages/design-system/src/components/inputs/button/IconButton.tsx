"use client";

import {
  IconButton as MUIIconButton,
  type IconButtonProps as MUIIconButtonProps,
} from "@mui/material";

export type IconButtonProps = MUIIconButtonProps;

export const IconButton = (props: IconButtonProps) => {
  return <MUIIconButton {...props} />;
};
