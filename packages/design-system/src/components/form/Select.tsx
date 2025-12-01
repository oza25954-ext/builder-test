"use client";

import {
  Select as MUISelect,
  SelectProps as MUISelectProps,
} from "@mui/material";

export type SelectProps = MUISelectProps;

export const Select = (props: SelectProps) => {
  return <MUISelect {...props} />;
};
