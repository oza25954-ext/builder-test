import { ElementType } from "react";
import {
  CardMedia as MUICardMedia,
  CardMediaProps as MUICardMediaProps,
} from "@mui/material";

export type CardMediaProps<
  C extends ElementType = "div",
  P = object,
> = MUICardMediaProps<C, P>;

export const CardMedia = <C extends ElementType = "div", P = object>(
  props: CardMediaProps<C, P>,
) => {
  return <MUICardMedia {...(props as MUICardMediaProps<C, P>)} />;
};
