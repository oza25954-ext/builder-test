import {
  Stepper as MUIStepper,
  StepperProps as MUIStepperProps,
} from "@mui/material";

export type StepperProps = MUIStepperProps;

export const Stepper = (props: StepperProps) => {
  return <MUIStepper {...props} />;
};
