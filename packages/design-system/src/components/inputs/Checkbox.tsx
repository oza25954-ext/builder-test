import {
  Checkbox as MUICheckbox,
  type CheckboxProps as MUICheckboxProps,
} from "@mui/material";

export type CheckboxProps = MUICheckboxProps;

export const Checkbox = (props: CheckboxProps) => {
  return <MUICheckbox {...props} />;
};
