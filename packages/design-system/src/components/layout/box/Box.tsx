import { Box as MUIBox, type BoxProps as MUIBoxProps } from "@mui/material";

export type BoxProps = MUIBoxProps;

export const Box = (props: BoxProps) => {
  return <MUIBox {...props} />;
};
