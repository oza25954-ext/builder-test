import {
  FormLabel as MUIFormLabel,
  type FormLabelProps as MUIFormLabelProps,
} from "@mui/material";

export type FormLabelProps = MUIFormLabelProps;

export const FormLabel = (props: FormLabelProps) => {
  return <MUIFormLabel {...props} />;
};
