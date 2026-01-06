"use client";

import { useEffect } from "react";

import { Box, Button, PageContainer, Typography } from "@pegasus/design-system";

export default function Error({
  error,
  reset,
}: {
  error: { digest?: string } & Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageContainer>
      <Box
        sx={{
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          gap: 3,
          justifyContent: "center",
          minHeight: "60vh",
          textAlign: "center",
        }}
      >
        <Typography component="h1" variant="h2">
          Bir hata oluştu!
        </Typography>

        <Typography color="text.secondary" variant="body1">
          {error.message || "Beklenmeyen bir hata meydana geldi."}
        </Typography>

        {error.digest ? (
          <Typography color="text.secondary" variant="body2">
            Hata Kodu: {error.digest}
          </Typography>
        ) : null}

        <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
          <Button color="primary" onClick={reset} variant="contained">
            Tekrar Dene
          </Button>

          <Button
            color="secondary"
            onClick={() => (window.location.href = "/")}
            variant="outlined"
          >
            Ana Sayfaya Dön
          </Button>
        </Box>
      </Box>
    </PageContainer>
  );
}
