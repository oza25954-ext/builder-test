"use client";

import { Chip as MUIChip, ChipProps as MUIChipProps } from "@mui/material";

export type ChipProps = MUIChipProps;

export const Chip = (props: ChipProps) => {
  return <MUIChip {...props} />;
};
