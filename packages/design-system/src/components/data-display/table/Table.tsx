import {
  Table as MUITable,
  type TableProps as MUITableProps,
} from "@mui/material";

export type TableProps = MUITableProps;

export const Table = (props: TableProps) => {
  return <MUITable {...props} />;
};
