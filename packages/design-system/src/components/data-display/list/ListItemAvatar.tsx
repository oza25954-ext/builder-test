import {
  ListItemAvatar as MUIListItemAvatar,
  type ListItemAvatarProps as MUIListItemAvatarProps,
} from "@mui/material";

export type ListItemAvatarProps = MUIListItemAvatarProps;

export const ListItemAvatar = (props: ListItemAvatarProps) => {
  return <MUIListItemAvatar {...props} />;
};
