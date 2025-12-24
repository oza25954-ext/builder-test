import {
  AccordionSummary as MUIAccordionSummary,
  type AccordionSummaryProps as MUIAccordionSummaryProps,
} from "@mui/material";

export type AccordionSummaryProps = MUIAccordionSummaryProps;

export const AccordionSummary = (props: AccordionSummaryProps) => {
  return <MUIAccordionSummary {...props} />;
};
