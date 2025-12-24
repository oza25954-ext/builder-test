import {
  ImageListItem as MUIImageListItem,
  type ImageListItemProps as MUIImageListItemProps,
} from "@mui/material";

export type ImageListItemProps = MUIImageListItemProps;

export const ImageListItem = (props: ImageListItemProps) => {
  return <MUIImageListItem {...props} />;
};
