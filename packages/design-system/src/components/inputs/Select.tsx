import {
  Select as MUISelect,
  type SelectChangeEvent as MUISelectChangeEvent,
  type SelectProps as MUISelectProps,
} from "@mui/material";

export type SelectChangeEvent<T = unknown> = MUISelectChangeEvent<T>;
export type SelectProps<T = unknown> = MUISelectProps<T>;

export const Select = <T = unknown,>(props: SelectProps<T>) => {
  return <MUISelect {...props} />;
};
