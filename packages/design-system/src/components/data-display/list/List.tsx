import { List as MUIList, type ListProps as MUIListProps } from "@mui/material";

export type ListProps = MUIListProps;

export const List = (props: ListProps) => {
  return <MUIList {...props} />;
};
