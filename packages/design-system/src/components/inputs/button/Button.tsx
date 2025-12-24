"use client";

import {
  Button as MUIButton,
  type ButtonProps as MUIButtonProps,
} from "@mui/material";
import { styled } from "@mui/material/styles";

export type PegasusButtonProps = MUIButtonProps;

const StyledButton = styled(MUIButton)(() => ({}));

export const Button = (props: PegasusButtonProps) => {
  const { size = "medium", variant = "contained", ...rest } = props;

  return <StyledButton size={size} variant={variant} {...rest} />;
};
