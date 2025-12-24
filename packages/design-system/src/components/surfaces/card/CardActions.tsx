import {
  CardActions as MUICardActions,
  type CardActionsProps as MUICardActionsProps,
} from "@mui/material";

export type CardActionsProps = MUICardActionsProps;

export const CardActions = (props: CardActionsProps) => {
  return <MUICardActions {...props} />;
};
