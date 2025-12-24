import {
  TableHead as MUITableHead,
  type TableHeadProps as MUITableHeadProps,
} from "@mui/material";

export type TableHeadProps = MUITableHeadProps;

export const TableHead = (props: TableHeadProps) => {
  return <MUITableHead {...props} />;
};
