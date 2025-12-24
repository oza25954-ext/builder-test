"use client";

export { closeSnackbar, enqueueSnackbar, useSnackbar } from "notistack";

import {
  SnackbarProvider as NotistackProvider,
  type SnackbarProviderProps,
} from "notistack";
import { type ReactNode } from "react";

import CustomSnackbar from "../components/feedback/snackbar/CustomSnackbar";

export interface ProviderProps extends Omit<SnackbarProviderProps, "children"> {
  children: ReactNode;
}

export const SnackbarProvider = ({ children, ...props }: ProviderProps) => {
  return (
    <NotistackProvider
      anchorOrigin={{
        horizontal: "right",
        vertical: "top",
      }}
      Components={{
        default: CustomSnackbar,
      }}
      maxSnack={3}
      {...props}
    >
      {children}
    </NotistackProvider>
  );
};
