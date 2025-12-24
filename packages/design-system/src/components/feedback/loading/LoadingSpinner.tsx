import { Box, CircularProgress } from "@mui/material";

interface LoadingSpinnerProps {
  color?: "error" | "info" | "primary" | "secondary" | "success" | "warning";
  size?: number;
}

export const LoadingSpinner = ({
  color = "primary",
  size = 40,
}: LoadingSpinnerProps) => {
  return (
    <Box
      alignItems="center"
      display="flex"
      justifyContent="center"
      minHeight="100px"
    >
      <CircularProgress color={color} size={size} />
    </Box>
  );
};
