import { Stack as MUIStack, StackProps as MUIStackProps } from "@mui/material";

export type StackProps = MUIStackProps;

export const Stack = (props: StackProps) => {
  return <MUIStack {...props} />;
};
