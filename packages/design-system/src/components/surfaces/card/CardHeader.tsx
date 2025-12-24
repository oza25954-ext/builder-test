import {
  CardHeader as MUICardHeader,
  type CardHeaderProps as MUICardHeaderProps,
} from "@mui/material";

export type CardHeaderProps = MUICardHeaderProps;

export const CardHeader = (props: CardHeaderProps) => {
  return <MUICardHeader {...props} />;
};
