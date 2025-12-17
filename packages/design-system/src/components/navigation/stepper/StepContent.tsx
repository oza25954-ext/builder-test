import {
  StepContent as MUIStepContent,
  StepContentProps as MUIStepContentProps,
} from "@mui/material";

export type StepContentProps = MUIStepContentProps;

export const StepContent = (props: StepContentProps) => {
  return <MUIStepContent {...props} />;
};
