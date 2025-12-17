import {
  Toolbar as MUIToolbar,
  ToolbarProps as MUIToolbarProps,
} from "@mui/material";

export type ToolbarProps = MUIToolbarProps;

export const Toolbar = (props: ToolbarProps) => {
  return <MUIToolbar {...props} />;
};
