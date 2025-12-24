"use client";

import { Button, PageContainer, Typography } from "@pegasus/design-system";

const Error = ({
  error,
  reset,
}: {
  error: { digest?: string } & Error;
  reset: () => void;
}) => {
  return (
    <PageContainer>
      <div
        style={{
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          justifyContent: "center",
          minHeight: "60vh",
          textAlign: "center",
        }}
      >
        <Typography component="h1" variant="h2">
          Bir hata oluştu!
        </Typography>
        <Typography color="textSecondary" variant="body1">
          {error.message || "Beklenmeyen bir hata meydana geldi."}
        </Typography>
        {error.digest ? (
          <Typography color="textSecondary" variant="body2">
            Hata Kodu: {error.digest}
          </Typography>
        ) : null}
        <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
          <Button color="primary" onClick={reset} variant="contained">
            Tekrar Dene
          </Button>
          <Button
            color="secondary"
            onClick={() => (globalThis.location.href = "/")}
            variant="outlined"
          >
            Ana Sayfaya Dön
          </Button>
        </div>
      </div>
    </PageContainer>
  );
};

export default Error;
