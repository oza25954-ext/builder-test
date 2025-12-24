import {
  RadioGroup as MUIRadioGroup,
  type RadioGroupProps as MUIRadioGroupProps,
} from "@mui/material";

export type RadioGroupProps = MUIRadioGroupProps;

export const RadioGroup = (props: RadioGroupProps) => {
  return <MUIRadioGroup {...props} />;
};
