import {
  Dialog as MUIDialog,
  DialogActions as MUIDialogActions,
  type DialogActionsProps as MUIDialogActionsProps,
  DialogContent as MUIDialogContent,
  type DialogContentProps as MUIDialogContentProps,
  DialogContentText as MUIDialogContentText,
  type DialogContentTextProps as MUIDialogContentTextProps,
  type DialogProps as MUIDialogProps,
  DialogTitle as MUIDialogTitle,
  type DialogTitleProps as MUIDialogTitleProps,
} from "@mui/material";

export type DialogActionsProps = MUIDialogActionsProps;
export type DialogContentProps = MUIDialogContentProps;
export type DialogContentTextProps = MUIDialogContentTextProps;
export type DialogProps = MUIDialogProps;
export type DialogTitleProps = MUIDialogTitleProps;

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
