"use client";

import {
  Button as MUIButton,
  ButtonProps as MUIButtonProps,
} from "@mui/material";
import { styled } from "@mui/material/styles";

export type PegasusButtonProps = MUIButtonProps & {
  variant?: "contained" | "outlined" | "text";

  size?: "small" | "medium" | "large";
};

const StyledButton = styled(MUIButton)(() => ({
  borderRadius: 8,
  fontWeight: 600,
  textTransform: "none",
  padding: "8px 20px",
  boxShadow: "none",
  transition: "0.2s all ease",

  "&:hover": {
    boxShadow: "none",
    opacity: 0.95,
  },

  "&.Mui-disabled": {
    opacity: 0.5,
    cursor: "not-allowed",
  },
}));

export const Button = (props: PegasusButtonProps) => {
  const { variant = "contained", size = "medium", ...rest } = props;

  return <StyledButton variant={variant} size={size} {...rest} />;
};
