import {
  AccordionDetails as MUIAccordionDetails,
  type AccordionDetailsProps as MUIAccordionDetailsProps,
} from "@mui/material";

export type AccordionDetailsProps = MUIAccordionDetailsProps;

export const AccordionDetails = (props: AccordionDetailsProps) => {
  return <MUIAccordionDetails {...props} />;
};
