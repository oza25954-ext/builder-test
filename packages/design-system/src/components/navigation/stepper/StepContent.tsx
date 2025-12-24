import {
  StepContent as MUIStepContent,
  type StepContentProps as MUIStepContentProps,
} from "@mui/material";

export type StepContentProps = MUIStepContentProps;

export const StepContent = (props: StepContentProps) => {
  return <MUIStepContent {...props} />;
};
