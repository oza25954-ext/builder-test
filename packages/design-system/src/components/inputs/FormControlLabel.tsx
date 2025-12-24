import {
  FormControlLabel as MUIFormControlLabel,
  type FormControlLabelProps as MUIFormControlLabelProps,
} from "@mui/material";

export type FormControlLabelProps = MUIFormControlLabelProps;

export const FormControlLabel = (props: FormControlLabelProps) => {
  return <MUIFormControlLabel {...props} />;
};
