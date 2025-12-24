import {
  StepLabel as MUIStepLabel,
  type StepLabelProps as MUIStepLabelProps,
} from "@mui/material";

export type StepLabelProps = MUIStepLabelProps;

export const StepLabel = (props: StepLabelProps) => {
  return <MUIStepLabel {...props} />;
};
