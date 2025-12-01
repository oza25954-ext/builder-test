"use client";

import {
  MenuItem as MUIMenuItem,
  MenuItemProps as MUIMenuItemProps,
} from "@mui/material";

export type MenuItemProps = MUIMenuItemProps;

export const MenuItem = (props: MenuItemProps) => {
  return <MUIMenuItem {...props} />;
};
