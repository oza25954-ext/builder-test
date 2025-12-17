import {
  ListItemAvatar as MUIListItemAvatar,
  ListItemAvatarProps as MUIListItemAvatarProps,
} from "@mui/material";

export type ListItemAvatarProps = MUIListItemAvatarProps;

export const ListItemAvatar = (props: ListItemAvatarProps) => {
  return <MUIListItemAvatar {...props} />;
};
