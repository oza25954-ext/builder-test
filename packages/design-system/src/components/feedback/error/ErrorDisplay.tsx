import { Alert, AlertTitle, Box, Button } from "@mui/material";

interface ErrorDisplayProps {
  error: Error | null | string;
  onRetry?: () => void;
  retryLabel?: string;
  severity?: "error" | "info" | "warning";
  title?: string;
}

export const ErrorDisplay = ({
  error,
  onRetry,
  retryLabel = "Tekrar Dene",
  severity = "error",
  title = "Bir hata oluştu",
}: ErrorDisplayProps) => {
  if (!error) {
    return null;
  }

  const errorMessage =
    typeof error === "string" ? error : error.message || "Bilinmeyen hata";

  return (
    <Box padding={2}>
      <Alert severity={severity}>
        <AlertTitle>{title}</AlertTitle>
        {errorMessage}
        {onRetry ? (
          <Box marginTop={2}>
            <Button onClick={onRetry} size="small" variant="outlined">
              {retryLabel}
            </Button>
          </Box>
        ) : null}
      </Alert>
    </Box>
  );
};
