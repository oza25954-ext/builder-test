"use client";

import { Alert } from "@mui/material";
import {
  type CustomContentProps,
  SnackbarContent,
  useSnackbar,
} from "notistack";
import { forwardRef } from "react";

const CustomSnackbar = forwardRef<HTMLDivElement, CustomContentProps>(
  (props, ref) => {
    const {
      action,
      anchorOrigin: _anchorOrigin,
      autoHideDuration: _autoHideDuration,
      className,
      hideIconVariant: _hideIconVariant,
      iconVariant: _iconVariant,
      id,
      message,
      // Filter out notistack internal props to prevent DOM warnings
      persist: _persist,
      style,
      variant,
      ...other
    } = props;

    const { closeSnackbar } = useSnackbar();

    return (
      <SnackbarContent
        className={className}
        ref={ref}
        role="alert"
        style={style}
        {...other}
      >
        <Alert
          action={typeof action === "function" ? action(id) : action}
          elevation={6}
          onClose={() => closeSnackbar(id)}
          severity={
            variant === "default"
              ? "info"
              : (variant as "error" | "info" | "success" | "warning")
          }
          sx={{ width: "100%" }}
          variant="filled"
        >
          {message}
        </Alert>
      </SnackbarContent>
    );
  },
);

CustomSnackbar.displayName = "CustomSnackbar";

export default CustomSnackbar;
