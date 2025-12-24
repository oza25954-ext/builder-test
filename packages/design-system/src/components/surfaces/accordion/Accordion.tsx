import {
  Accordion as MUIAccordion,
  type AccordionProps as MUIAccordionProps,
} from "@mui/material";

export type AccordionProps = MUIAccordionProps;

export const Accordion = (props: AccordionProps) => {
  return <MUIAccordion {...props} />;
};
