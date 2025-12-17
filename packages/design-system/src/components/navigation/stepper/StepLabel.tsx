import {
  StepLabel as MUIStepLabel,
  StepLabelProps as MUIStepLabelProps,
} from "@mui/material";

export type StepLabelProps = MUIStepLabelProps;

export const StepLabel = (props: StepLabelProps) => {
  return <MUIStepLabel {...props} />;
};
