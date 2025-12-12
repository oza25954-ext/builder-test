"use client";

import { Box, styled } from "@pegasus/design-system";

export const LayoutContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
});

export const MainContent = styled(Box)({
  flex: 1,
  display: "flex",
  flexDirection: "column",
});
