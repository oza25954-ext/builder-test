"use client";

import { useTranslations } from "next-intl";
import { Box, Typography, Card, styled } from "@pegasus/design-system";

const PointsSummaryCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: theme.palette.common.white,
  padding: theme.spacing(4),
  borderRadius: "6px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  marginBottom: theme.spacing(4),
}));

const TransactionItem = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(2, 0),
  borderBottom: `1px solid ${theme.palette.divider}`,
  "&:last-child": {
    borderBottom: "none",
  },
}));

const PointsPage = () => {
  const t = useTranslations("profile.points");

  // Mock data for demonstration
  const points = 12540;
  const transactions = [
    {
      id: 1,
      date: "15.12.2023",
      description: "Flight: SAW - ADB",
      amount: "+850",
    },
    {
      id: 2,
      date: "10.12.2023",
      description: "Marketplace Purchase",
      amount: "-1200",
    },
    {
      id: 3,
      date: "01.12.2023",
      description: "Early Booking Bonus",
      amount: "+2500",
    },
  ];

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", py: 4 }}>
      <Typography
        variant="h4"
        fontWeight={900}
        sx={{ mb: 1, color: "text.primary" }}
      >
        {t("title")}
      </Typography>
      <Typography variant="body1" sx={{ mb: 4, color: "text.secondary" }}>
        {t("description")}
      </Typography>

      <PointsSummaryCard>
        <Typography variant="overline" sx={{ opacity: 0.8, letterSpacing: 1 }}>
          {t("totalPoints")}
        </Typography>
        <Typography variant="h2" fontWeight={900} sx={{ mt: 1 }}>
          {points}
          <Typography
            component="span"
            variant="h5"
            sx={{ ml: 1, opacity: 0.7 }}
          >
            BolBol
          </Typography>
        </Typography>
      </PointsSummaryCard>

      <Card sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
          {t("recentTransactions")}
        </Typography>

        {transactions.length > 0 ? (
          <Box>
            {transactions.map((tx) => (
              <TransactionItem key={tx.id}>
                <Box>
                  <Typography variant="subtitle2" fontWeight={700}>
                    {tx.description}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary" }}
                  >
                    {tx.date}
                  </Typography>
                </Box>
                <Typography
                  variant="subtitle1"
                  fontWeight={900}
                  sx={{
                    color: tx.amount.startsWith("+")
                      ? "success.main"
                      : "error.main",
                  }}
                >
                  {tx.amount}
                </Typography>
              </TransactionItem>
            ))}
          </Box>
        ) : (
          <Typography
            variant="body2"
            sx={{ textAlign: "center", py: 4, color: "text.secondary" }}
          >
            {t("noTransactions")}
          </Typography>
        )}
      </Card>
    </Box>
  );
};

export default PointsPage;
