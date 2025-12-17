"use client";

import { forwardRef } from "react";
import { SnackbarContent, CustomContentProps, useSnackbar } from "notistack";
import { Alert } from "@mui/material";

const CustomSnackbar = forwardRef<HTMLDivElement, CustomContentProps>(
  (props, ref) => {
    const {
      id,
      message,
      variant,
      action,
      style,
      className,
      // Filter out notistack internal props to prevent DOM warnings
      persist: _persist,
      hideIconVariant: _hideIconVariant,
      iconVariant: _iconVariant,
      anchorOrigin: _anchorOrigin,
      autoHideDuration: _autoHideDuration,
      ...other
    } = props;

    const { closeSnackbar } = useSnackbar();

    return (
      <SnackbarContent
        ref={ref}
        role="alert"
        style={style}
        className={className}
        {...other}
      >
        <Alert
          severity={
            variant === "default"
              ? "info"
              : (variant as "success" | "info" | "warning" | "error")
          }
          elevation={6}
          variant="filled"
          sx={{ width: "100%" }}
          action={typeof action === "function" ? action(id) : action}
          onClose={() => closeSnackbar(id)}
        >
          {message}
        </Alert>
      </SnackbarContent>
    );
  },
);

CustomSnackbar.displayName = "CustomSnackbar";

export default CustomSnackbar;
