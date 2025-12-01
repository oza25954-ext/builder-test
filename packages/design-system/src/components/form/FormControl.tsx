"use client";

import {
  FormControl as MUIFormControl,
  FormControlProps as MUIFormControlProps,
} from "@mui/material";

export type FormControlProps = MUIFormControlProps;

export const FormControl = (props: FormControlProps) => {
  return <MUIFormControl {...props} />;
};
