import {
  Switch as MUISwitch,
  type SwitchProps as MUISwitchProps,
} from "@mui/material";

export type SwitchProps = MUISwitchProps;

export const Switch = (props: SwitchProps) => {
  return <MUISwitch {...props} />;
};
