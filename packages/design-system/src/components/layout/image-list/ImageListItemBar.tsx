import {
  ImageListItemBar as MUIImageListItemBar,
  type ImageListItemBarProps as MUIImageListItemBarProps,
} from "@mui/material";

export type ImageListItemBarProps = MUIImageListItemBarProps;

export const ImageListItemBar = (props: ImageListItemBarProps) => {
  return <MUIImageListItemBar {...props} />;
};
