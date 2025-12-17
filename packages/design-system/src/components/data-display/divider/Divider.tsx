import {
  Divider as MUIDivider,
  DividerProps as MUIDividerProps,
} from "@mui/material";

export type DividerProps = MUIDividerProps;

export const Divider = (props: DividerProps) => {
  return <MUIDivider {...props} />;
};
