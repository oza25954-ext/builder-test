import {
  Skeleton as MUISkeleton,
  type SkeletonProps as MUISkeletonProps,
} from "@mui/material";

export type SkeletonProps = MUISkeletonProps;

export const Skeleton = (props: SkeletonProps) => {
  return <MUISkeleton {...props} />;
};
