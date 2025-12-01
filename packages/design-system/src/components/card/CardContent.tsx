"use client";

import {
  CardContent as MUICardContent,
  CardContentProps as MUICardContentProps,
} from "@mui/material";

export type CardContentProps = MUICardContentProps;

export const CardContent = (props: CardContentProps) => {
  return <MUICardContent {...props} />;
};
