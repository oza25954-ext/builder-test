import { CircularProgress, Box } from "@mui/material";

interface LoadingSpinnerProps {
  size?: number;
  color?: "primary" | "secondary" | "error" | "info" | "success" | "warning";
}

export const LoadingSpinner = ({
  size = 40,
  color = "primary",
}: LoadingSpinnerProps) => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100px"
    >
      <CircularProgress size={size} color={color} />
    </Box>
  );
};
