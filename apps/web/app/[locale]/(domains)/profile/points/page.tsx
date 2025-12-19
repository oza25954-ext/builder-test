"use client";

import { useTranslations } from "next-intl";
import { Box, Typography, Card, styled } from "@pegasus/design-system";
import { PointStatus } from "@pegasus/domain-profile";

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
  const ts = useTranslations("profile.points.status");

  // Mock data for demonstration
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

  const benefits = [
    {
      id: 1,
      label: ts("benefits.winter"),
      points: ts("pointsPerItem", { points: "2000" }),
      icon: "/icons/benefit-winter.svg",
    },
    {
      id: 2,
      label: ts("benefits.summer"),
      points: ts("pointsPerItem", { points: "2000" }),
      icon: "/icons/benefit-summer.svg",
    },
    {
      id: 3,
      label: ts("benefits.flex"),
      points: ts("pointsPerItem", { points: "2925" }),
      icon: "/icons/benefit-flex.svg",
    },
    {
      id: 4,
      label: ts("benefits.sandwich"),
      points: ts("pointsPerItem", { points: "3520" }),
      icon: "/icons/benefit-sandwich.svg",
    },
    {
      id: 5,
      label: ts("benefits.seat"),
      points: ts("pointsPerItem", { points: "6400" }),
      icon: "/icons/benefit-seat.svg",
    },
    {
      id: 6,
      label: ts("benefits.baggage"),
      points: ts("pointsPerItem", { points: "9900" }),
      icon: "/icons/benefit-baggage.svg",
    },
  ];

  return (
    <Box sx={{ py: 2 }}>
      <PointStatus
        title={ts("title")}
        noPointsText={ts("noPoints")}
        domesticLabel={ts("domestic")}
        internationalLabel={ts("international")}
        benefitMessage={ts("benefitMessage")}
        disclaimer={ts("disclaimer")}
        benefits={benefits}
      />

      <Box sx={{ mt: 4 }}>
        <Card
          sx={{
            p: 4,
            borderRadius: "4px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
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
    </Box>
  );
};

export default PointsPage;
