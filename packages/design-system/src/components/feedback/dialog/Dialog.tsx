import {
  Dialog as MUIDialog,
  DialogProps as MUIDialogProps,
  DialogTitle as MUIDialogTitle,
  DialogTitleProps as MUIDialogTitleProps,
  DialogContent as MUIDialogContent,
  DialogContentProps as MUIDialogContentProps,
  DialogContentText as MUIDialogContentText,
  DialogContentTextProps as MUIDialogContentTextProps,
  DialogActions as MUIDialogActions,
  DialogActionsProps as MUIDialogActionsProps,
} from "@mui/material";

export type DialogProps = MUIDialogProps;
export type DialogTitleProps = MUIDialogTitleProps;
export type DialogContentProps = MUIDialogContentProps;
export type DialogContentTextProps = MUIDialogContentTextProps;
export type DialogActionsProps = MUIDialogActionsProps;

export const Dialog = (props: DialogProps) => {
  return <MUIDialog {...props} />;
};

export const DialogTitle = (props: DialogTitleProps) => {
  return <MUIDialogTitle {...props} />;
};

export const DialogContent = (props: DialogContentProps) => {
  return <MUIDialogContent {...props} />;
};

export const DialogContentText = (props: DialogContentTextProps) => {
  return <MUIDialogContentText {...props} />;
};

export const DialogActions = (props: DialogActionsProps) => {
  return <MUIDialogActions {...props} />;
};
