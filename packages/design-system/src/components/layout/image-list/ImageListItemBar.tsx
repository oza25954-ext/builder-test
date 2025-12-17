import {
  ImageListItemBar as MUIImageListItemBar,
  ImageListItemBarProps as MUIImageListItemBarProps,
} from "@mui/material";

export type ImageListItemBarProps = MUIImageListItemBarProps;

export const ImageListItemBar = (props: ImageListItemBarProps) => {
  return <MUIImageListItemBar {...props} />;
};
