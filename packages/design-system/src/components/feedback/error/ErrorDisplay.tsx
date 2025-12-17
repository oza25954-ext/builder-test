import { Alert, AlertTitle, Box, Button } from "@mui/material";

interface ErrorDisplayProps {
  error: string | Error | null;
  title?: string;
  onRetry?: () => void;
  retryLabel?: string;
  severity?: "error" | "warning" | "info";
}

export const ErrorDisplay = ({
  error,
  title = "Bir hata oluştu",
  onRetry,
  retryLabel = "Tekrar Dene",
  severity = "error",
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
        {onRetry && (
          <Box marginTop={2}>
            <Button variant="outlined" size="small" onClick={onRetry}>
              {retryLabel}
            </Button>
          </Box>
        )}
      </Alert>
    </Box>
  );
};
