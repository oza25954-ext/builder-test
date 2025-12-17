import { Menu as MUIMenu, MenuProps as MUIMenuProps } from "@mui/material";

export type MenuProps = MUIMenuProps;

export const Menu = (props: MenuProps) => {
  return <MUIMenu {...props} />;
};
