"use client";

import {
  InputLabel as MUIInputLabel,
  InputLabelProps as MUIInputLabelProps,
} from "@mui/material";

export type InputLabelProps = MUIInputLabelProps;

export const InputLabel = (props: InputLabelProps) => {
  return <MUIInputLabel {...props} />;
};
