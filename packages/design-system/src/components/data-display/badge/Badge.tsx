import {
  Badge as MUIBadge,
  type BadgeProps as MUIBadgeProps,
} from "@mui/material";

export type BadgeProps = MUIBadgeProps;

export const Badge = (props: BadgeProps) => {
  return <MUIBadge {...props} />;
};
