"use client";

const GlobalError = ({
  error,
  reset,
}: {
  error: { digest?: string } & Error;
  reset: () => void;
}) => {
  // global-error must include html and body tags

  return (
    <html lang="tr">
      <body>
        <div
          style={{
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            minHeight: "100vh",
            padding: "24px",
            textAlign: "center",
          }}
        >
          <h1>Kritik Hata</h1>
          <p>{error.message || "Uygulama başlatılamadı."}</p>
          <button
            onClick={reset}
            style={{ marginTop: "16px", padding: "8px 16px" }}
          >
            Tekrar Dene
          </button>
        </div>
      </body>
    </html>
  );
};

export default GlobalError;
