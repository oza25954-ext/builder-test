import { Box, Typography } from "@mui/material";

import { LoadingSpinner } from "./LoadingSpinner";

interface PageLoadingProps {
  message?: string;
  fullScreen?: boolean;
}

export const PageLoading = ({
  message = "Yükleniyor...",
  fullScreen = false,
}: PageLoadingProps) => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      gap={2}
      minHeight={fullScreen ? "100vh" : "400px"}
      padding={4}
    >
      <LoadingSpinner />
      {message && (
        <Typography variant="body1" color="textSecondary">
          {message}
        </Typography>
      )}
    </Box>
  );
};
