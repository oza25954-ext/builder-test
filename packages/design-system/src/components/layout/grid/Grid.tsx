import { Grid as MUIGrid, type GridProps as MUIGridProps } from "@mui/material";

export type GridProps = MUIGridProps;

export const Grid = (props: GridProps) => {
  return <MUIGrid {...props} />;
};
