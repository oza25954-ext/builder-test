"use client";

const GlobalError = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  // global-error must include html and body tags

  return (
    <html lang="tr">
      <body>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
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
