"use client";

import { useSnackbar, Button } from "@pegasus/design-system";

export const SnackbarTest = () => {
  const { enqueueSnackbar } = useSnackbar();

  const handleClick = () => {
    enqueueSnackbar("Bu bir test bildirimidir!", { variant: "error" });
  };

  return (
    <Button variant="contained" color="secondary" onClick={handleClick}>
      Test Snackbar
    </Button>
  );
};
