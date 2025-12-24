import { Box, Typography } from "@mui/material";

import { LoadingSpinner } from "./LoadingSpinner";

interface PageLoadingProps {
  fullScreen?: boolean;
  message?: string;
}

export const PageLoading = ({
  fullScreen = false,
  message = "Yükleniyor...",
}: PageLoadingProps) => {
  return (
    <Box
      alignItems="center"
      display="flex"
      flexDirection="column"
      gap={2}
      justifyContent="center"
      minHeight={fullScreen ? "100vh" : "400px"}
      padding={4}
    >
      <LoadingSpinner />
      {message && (
        <Typography color="textSecondary" variant="body1">
          {message}
        </Typography>
      )}
    </Box>
  );
};
