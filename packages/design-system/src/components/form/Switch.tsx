"use client";

import {
  Switch as MUISwitch,
  SwitchProps as MUISwitchProps,
} from "@mui/material";

export type SwitchProps = MUISwitchProps;

export const Switch = (props: SwitchProps) => {
  return <MUISwitch {...props} />;
};
