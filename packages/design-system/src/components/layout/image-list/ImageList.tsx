import {
  ImageList as MUIImageList,
  type ImageListProps as MUIImageListProps,
} from "@mui/material";

export type ImageListProps = MUIImageListProps;

export const ImageList = (props: ImageListProps) => {
  return <MUIImageList {...props} />;
};
