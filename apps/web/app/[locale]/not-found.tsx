"use client";

import { Box, Typography, Button } from "@pegasus/design-system";
import { Link } from "../../i18n/routing";

const NotFound = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "400px",
        textAlign: "center",
        padding: 4,
      }}
    >
      <Typography
        variant="h1"
        sx={{ fontSize: "6rem", fontWeight: 900, mb: 2, color: "primary.main" }}
      >
        404
      </Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Aradığınız sayfa bulunamadı.
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: "text.secondary" }}>
        Görünüşe göre uçuş rotanızda bir hata oluştu. Ana sayfaya dönerek yeni
        bir uçuş aramaya ne dersiniz?
      </Typography>
      <Button variant="contained" component={Link} href="/">
        Ana Sayfaya Dön
      </Button>
    </Box>
  );
};

export default NotFound;
