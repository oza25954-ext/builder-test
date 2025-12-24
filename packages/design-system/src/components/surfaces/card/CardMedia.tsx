import {
  CardMedia as MUICardMedia,
  type CardMediaProps as MUICardMediaProps,
} from "@mui/material";
import { type ElementType } from "react";

export type CardMediaProps<
  C extends ElementType = "div",
  P = object,
> = MUICardMediaProps<C, P>;

export const CardMedia = <C extends ElementType = "div", P = object>(
  props: CardMediaProps<C, P>,
) => {
  return <MUICardMedia {...(props as MUICardMediaProps<C, P>)} />;
};
