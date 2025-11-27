"use client";

import { Container, ContainerProps } from "@mui/material";

export type PageContainerProps = ContainerProps & {
  fullHeight?: boolean;
};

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
