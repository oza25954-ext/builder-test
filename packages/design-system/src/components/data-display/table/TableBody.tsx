import {
  TableBody as MUITableBody,
  type TableBodyProps as MUITableBodyProps,
} from "@mui/material";

export type TableBodyProps = MUITableBodyProps;

export const TableBody = (props: TableBodyProps) => {
  return <MUITableBody {...props} />;
};
