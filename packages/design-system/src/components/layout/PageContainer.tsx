import { Container, type ContainerProps } from "@mui/material";

export type PageContainerProps = {
  fullHeight?: boolean;
} & ContainerProps;

export const PageContainer = ({
  fullHeight = false,
  ...rest
}: PageContainerProps) => {
  return (
    <Container
      maxWidth="lg"
      sx={{
        py: 3,
        ...(fullHeight && { minHeight: "100vh" }),
      }}
      {...rest}
    />
  );
};
