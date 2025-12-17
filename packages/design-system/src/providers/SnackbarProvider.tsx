"use client";

export { useSnackbar, enqueueSnackbar, closeSnackbar } from "notistack";

import { ReactNode } from "react";
import {
  SnackbarProvider as NotistackProvider,
  SnackbarProviderProps,
} from "notistack";
import CustomSnackbar from "../components/feedback/snackbar/CustomSnackbar";

export interface ProviderProps extends Omit<SnackbarProviderProps, "children"> {
  children: ReactNode;
}

export const SnackbarProvider = ({ children, ...props }: ProviderProps) => {
  return (
    <NotistackProvider
      maxSnack={3}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      Components={{
        default: CustomSnackbar,
      }}
      {...props}
    >
      {children}
    </NotistackProvider>
  );
};
