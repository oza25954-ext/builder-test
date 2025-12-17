import {
  ListItemButton as MUIListItemButton,
  ListItemButtonProps as MUIListItemButtonProps,
} from "@mui/material";

export type ListItemButtonProps = MUIListItemButtonProps;

export const ListItemButton = (props: ListItemButtonProps) => {
  return <MUIListItemButton {...props} />;
};
