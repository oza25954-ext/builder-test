import { Chip as MUIChip, type ChipProps as MUIChipProps } from "@mui/material";

export type ChipProps = MUIChipProps;

export const Chip = (props: ChipProps) => {
  return <MUIChip {...props} />;
};
