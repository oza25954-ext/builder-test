import {
  ListItemIcon as MUIListItemIcon,
  type ListItemIconProps as MUIListItemIconProps,
} from "@mui/material";

export type ListItemIconProps = MUIListItemIconProps;

export const ListItemIcon = (props: ListItemIconProps) => {
  return <MUIListItemIcon {...props} />;
};
