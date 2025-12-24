import {
  TableRow as MUITableRow,
  type TableRowProps as MUITableRowProps,
} from "@mui/material";

export type TableRowProps = MUITableRowProps;

export const TableRow = (props: TableRowProps) => {
  return <MUITableRow {...props} />;
};
