"use client";

import { useEffect } from "react";

import { Button, PageContainer, Typography } from "@pegasus/design-system";

const Error = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  useEffect(() => {
    // Log error to error reporting service
    console.error("Application error:", error);
  }, [error]);

  return (
    <PageContainer>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
          textAlign: "center",
          gap: "24px",
        }}
      >
        <Typography variant="h2" component="h1">
          Bir hata oluştu!
        </Typography>
        <Typography variant="body1" color="textSecondary">
          {error.message || "Beklenmeyen bir hata meydana geldi."}
        </Typography>
        {error.digest && (
          <Typography variant="body2" color="textSecondary">
            Hata Kodu: {error.digest}
          </Typography>
        )}
        <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
          <Button variant="contained" color="primary" onClick={reset}>
            Tekrar Dene
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => (window.location.href = "/")}
          >
            Ana Sayfaya Dön
          </Button>
        </div>
      </div>
    </PageContainer>
  );
};

export default Error;
