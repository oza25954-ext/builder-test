"use client";

import { Box, Button, Typography } from "@pegasus/design-system";

import { Link } from "../../i18n/routing";

const NotFound = () => {
  return (
    <Box
      sx={{
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minHeight: "400px",
        padding: 4,
        textAlign: "center",
      }}
    >
      <Typography
        sx={{ color: "primary.main", fontSize: "6rem", fontWeight: 900, mb: 2 }}
        variant="h1"
      >
        404
      </Typography>
      <Typography sx={{ mb: 4 }} variant="h4">
        Aradığınız sayfa bulunamadı.
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 6 }} variant="body1">
        Görünüşe göre uçuş rotanızda bir hata oluştu. Ana sayfaya dönerek yeni
        bir uçuş aramaya ne dersiniz?
      </Typography>
      <Button component={Link} href="/" variant="contained">
        Ana Sayfaya Dön
      </Button>
    </Box>
  );
};

export default NotFound;
