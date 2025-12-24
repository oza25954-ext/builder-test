import { Box, Typography } from "@mui/material";

import { LoadingSpinner } from "./LoadingSpinner";

interface PageLoadingProps {
  isFullScreen?: boolean;
  message?: string;
}

export const PageLoading = ({
  isFullScreen = false,
  message = "Yükleniyor...",
}: PageLoadingProps) => {
  return (
    <Box
      alignItems="center"
      display="flex"
      flexDirection="column"
      gap={2}
      justifyContent="center"
      minHeight={isFullScreen ? "100vh" : "400px"}
      padding={4}
    >
      <LoadingSpinner />
      {message ? (
        <Typography color="textSecondary" variant="body1">
          {message}
        </Typography>
      ) : null}
    </Box>
  );
};
