import {
  StepButton as MUIStepButton,
  StepButtonProps as MUIStepButtonProps,
} from "@mui/material";

export type StepButtonProps = MUIStepButtonProps;

export const StepButton = (props: StepButtonProps) => {
  return <MUIStepButton {...props} />;
};
