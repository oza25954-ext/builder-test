"use client";

import {
  Button as MUIButton,
  ButtonProps as MUIButtonProps,
} from "@mui/material";
import { styled } from "@mui/material/styles";

export type PegasusButtonProps = MUIButtonProps;

const StyledButton = styled(MUIButton)(() => ({}));

export const Button = (props: PegasusButtonProps) => {
  const { variant = "contained", size = "medium", ...rest } = props;

  return <StyledButton variant={variant} size={size} {...rest} />;
};
