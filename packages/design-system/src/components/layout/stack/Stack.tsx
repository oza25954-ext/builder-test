import {
  Stack as MUIStack,
  type StackProps as MUIStackProps,
} from "@mui/material";

export type StackProps = MUIStackProps;

export const Stack = (props: StackProps) => {
  return <MUIStack {...props} />;
};
