"use client";

import {
  Avatar as MUIAvatar,
  AvatarProps as MUIAvatarProps,
} from "@mui/material";

export type AvatarProps = MUIAvatarProps;

export const Avatar = (props: AvatarProps) => {
  return <MUIAvatar {...props} />;
};
