"use client";

import { Button, useSnackbar } from "@pegasus/design-system";

export const SnackbarTest = () => {
  const { enqueueSnackbar } = useSnackbar();

  const handleClick = () => {
    enqueueSnackbar("Bu bir test bildirimidir!", { variant: "error" });
  };

  return (
    <Button color="secondary" onClick={handleClick} variant="contained">
      Test Snackbar
    </Button>
  );
};
