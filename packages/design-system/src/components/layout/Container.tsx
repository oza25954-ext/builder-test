import {
  Container as MUIContainer,
  ContainerProps as MUIContainerProps,
} from "@mui/material";

export type ContainerProps = MUIContainerProps;

export const Container = (props: ContainerProps) => {
  return <MUIContainer {...props} />;
};
