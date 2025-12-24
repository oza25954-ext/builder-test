import {
  Avatar as MUIAvatar,
  type AvatarProps as MUIAvatarProps,
} from "@mui/material";

export type AvatarProps = MUIAvatarProps;

export const Avatar = (props: AvatarProps) => {
  return <MUIAvatar {...props} />;
};
