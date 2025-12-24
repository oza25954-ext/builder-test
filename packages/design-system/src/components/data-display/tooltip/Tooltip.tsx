import {
  Tooltip as MUITooltip,
  type TooltipProps as MUITooltipProps,
} from "@mui/material";

export type TooltipProps = MUITooltipProps;

export const Tooltip = (props: TooltipProps) => {
  return <MUITooltip {...props} />;
};
