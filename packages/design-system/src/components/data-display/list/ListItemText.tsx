import {
  ListItemText as MUIListItemText,
  ListItemTextProps as MUIListItemTextProps,
} from "@mui/material";

export type ListItemTextProps = MUIListItemTextProps;

export const ListItemText = (props: ListItemTextProps) => {
  return <MUIListItemText {...props} />;
};
