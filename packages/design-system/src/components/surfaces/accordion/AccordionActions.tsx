import {
  AccordionActions as MUIAccordionActions,
  AccordionActionsProps as MUIAccordionActionsProps,
} from "@mui/material";

export type AccordionActionsProps = MUIAccordionActionsProps;

export const AccordionActions = (props: AccordionActionsProps) => {
  return <MUIAccordionActions {...props} />;
};
