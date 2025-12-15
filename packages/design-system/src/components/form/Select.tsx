import {
  Select as MUISelect,
  SelectProps as MUISelectProps,
  SelectChangeEvent as MUISelectChangeEvent,
} from "@mui/material";

export type SelectProps<T = unknown> = MUISelectProps<T>;
export type SelectChangeEvent<T = unknown> = MUISelectChangeEvent<T>;

export const Select = <T = unknown,>(props: SelectProps<T>) => {
  return <MUISelect {...props} />;
};
