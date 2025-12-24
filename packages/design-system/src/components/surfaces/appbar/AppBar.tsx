import {
  AppBar as MUIAppBar,
  type AppBarProps as MUIAppBarProps,
} from "@mui/material";

export type AppBarProps = MUIAppBarProps;

export const AppBar = (props: AppBarProps) => {
  return <MUIAppBar {...props} />;
};
