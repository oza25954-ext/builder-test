"use client";

import { Card as MUICard, CardProps as MUICardProps } from "@mui/material";

export type CardProps = MUICardProps;

export const Card = (props: CardProps) => {
  return <MUICard {...props} />;
};
