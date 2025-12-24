import {
  TableContainer as MUITableContainer,
  type TableContainerProps as MUITableContainerProps,
} from "@mui/material";

export type TableContainerProps = MUITableContainerProps;

export const TableContainer = (props: TableContainerProps) => {
  return <MUITableContainer {...props} />;
};
