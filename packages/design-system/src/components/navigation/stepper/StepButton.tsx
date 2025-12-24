import {
  StepButton as MUIStepButton,
  type StepButtonProps as MUIStepButtonProps,
} from "@mui/material";

export type StepButtonProps = MUIStepButtonProps;

export const StepButton = (props: StepButtonProps) => {
  return <MUIStepButton {...props} />;
};
