import { Container, type ContainerProps } from "@mui/material";

export type PageContainerProps = {
  isFullHeight?: boolean;
} & ContainerProps;

export const PageContainer = ({
  isFullHeight = false,
  ...rest
}: PageContainerProps) => {
  return (
    <Container
      maxWidth="lg"
      sx={{
        py: 3,
        ...(isFullHeight && { minHeight: "100vh" }),
      }}
      {...rest}
    />
  );
};
