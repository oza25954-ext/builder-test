import {
  LinearProgress as MUILinearProgress,
  type LinearProgressProps as MUILinearProgressProps,
} from "@mui/material";

export type LinearProgressProps = MUILinearProgressProps;

export const LinearProgress = (props: LinearProgressProps) => {
  return <MUILinearProgress {...props} />;
};
