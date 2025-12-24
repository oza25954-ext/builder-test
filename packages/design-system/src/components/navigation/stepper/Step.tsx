import { Step as MUIStep, type StepProps as MUIStepProps } from "@mui/material";

export type StepProps = MUIStepProps;

export const Step = (props: StepProps) => {
  return <MUIStep {...props} />;
};
