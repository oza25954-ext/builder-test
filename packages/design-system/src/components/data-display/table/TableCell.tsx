import {
  TableCell as MUITableCell,
  type TableCellProps as MUITableCellProps,
} from "@mui/material";

export type TableCellProps = MUITableCellProps;

export const TableCell = (props: TableCellProps) => {
  return <MUITableCell {...props} />;
};
