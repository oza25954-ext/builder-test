import {
  ListItemButton as MUIListItemButton,
  type ListItemButtonProps as MUIListItemButtonProps,
} from "@mui/material";

export type ListItemButtonProps = MUIListItemButtonProps;

export const ListItemButton = (props: ListItemButtonProps) => {
  return <MUIListItemButton {...props} />;
};
