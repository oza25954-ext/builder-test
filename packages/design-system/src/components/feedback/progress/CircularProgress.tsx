import {
  CircularProgress as MUICircularProgress,
  type CircularProgressProps as MUICircularProgressProps,
} from "@mui/material";

export type CircularProgressProps = MUICircularProgressProps;

export const CircularProgress = (props: CircularProgressProps) => {
  return <MUICircularProgress {...props} />;
};
