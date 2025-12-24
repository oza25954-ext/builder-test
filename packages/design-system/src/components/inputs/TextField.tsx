import { TextField as MUITextField, type TextFieldProps } from "@mui/material";

export type PegasusTextFieldProps = TextFieldProps;

export const TextField = (props: PegasusTextFieldProps) => {
  return <MUITextField fullWidth {...props} />;
};

export { type TextFieldProps } from "@mui/material";
