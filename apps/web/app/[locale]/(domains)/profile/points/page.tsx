"use client";

import { useTranslations } from "next-intl";

import {
  Box,
  Card,
  styled,
  Typography,
  useTheme,
} from "@pegasus/design-system";
import {
  PointStatus,
  selectCachedPoints,
  useGetProfileOverallQuery,
} from "@pegasus/domain-profile";
import { useAppSelector } from "@pegasus/store";

const TransactionItem = styled(Box)(({ theme }) => ({
  "&:last-child": {
    borderBottom: "none",
  },
  alignItems: "center",
  borderBottom: `1px solid ${theme.palette.divider}`,
  display: "flex",
  justifyContent: "space-between",
  padding: theme.spacing(2, 0),
}));

const PointsPage = () => {
  const t = useTranslations("profile.points");
  const ts = useTranslations("profile.points.status");
  const theme = useTheme();

  // 1. Fetch data via RTK Query
  const { data: overall } = useGetProfileOverallQuery();

  // 2. Access the same data via a selector (synced through extraReducers in profileSlice)
  const cachedPoints = useAppSelector(selectCachedPoints);

  // Mock data for demonstration
  const transactions = [
    {
      amount: "+850",
      date: "15.12.2023",
      description: "Flight: SAW - ADB",
      id: 1,
    },
    {
      amount: "-1200",
      date: "10.12.2023",
      description: "Marketplace Purchase",
      id: 2,
    },
    {
      amount: "+2500",
      date: "01.12.2023",
      description: "Early Booking Bonus",
      id: 3,
    },
  ];

  const benefits = [
    {
      icon: "/icons/benefit-winter.svg",
      id: 1,
      label: ts("benefits.winter"),
      points: ts("pointsPerItem", { points: "2000" }),
    },
    {
      icon: "/icons/benefit-summer.svg",
      id: 2,
      label: ts("benefits.summer"),
      points: ts("pointsPerItem", { points: "2000" }),
    },
    {
      icon: "/icons/benefit-flex.svg",
      id: 3,
      label: ts("benefits.flex"),
      points: ts("pointsPerItem", { points: "2925" }),
    },
    {
      icon: "/icons/benefit-sandwich.svg",
      id: 4,
      label: ts("benefits.sandwich"),
      points: ts("pointsPerItem", { points: "3520" }),
    },
    {
      icon: "/icons/benefit-seat.svg",
      id: 22,
      label: ts("benefits.seat"),
      points: ts("pointsPerItem", { points: "6400" }),
    },
    {
      icon: "/icons/benefit-baggage.svg",
      id: 6,
      label: ts("benefits.baggage"),
      points: ts("pointsPerItem", { points: "9900" }),
    },
  ];

  return (
    <Box sx={{ py: 2 }}>
      <PointStatus
        benefitMessage={ts("benefitMessage")}
        benefits={benefits}
        disclaimer={ts("disclaimer")}
        domesticLabel={ts("domestic")}
        internationalLabel={ts("international")}
        noPointsText={ts("noPoints")}
        points={overall?.memberCardDetailResponse?.totalPoints}
        title={ts("title")}
      />

      {/* State Management Example Section */}
      <Card
        sx={{
          backgroundColor: theme.palette.action.hover,
          border: `1px dashed ${theme.palette.divider}`,
          mt: 4,
          p: 4,
        }}
      >
        <Typography fontWeight={700} sx={{ mb: 2 }} variant="h6">
          Geliştirici Örneği: Cross-State Synchronization
        </Typography>
        <Typography sx={{ mb: 2 }} variant="body2">
          Bu değer <code>extraReducers</code> kullanılarak API yanıtından
          otomatik olarak <code>profileSlice</code>&apos;a kopyalanmıştır.
        </Typography>
        <Typography color="primary" variant="h5">
          Selector&apos;dan Gelen Puan: <strong>{cachedPoints}</strong>
        </Typography>
      </Card>

      <Box sx={{ mt: 4 }}>
        <Card
          sx={{
            borderRadius: "4px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            p: 4,
          }}
        >
          <Typography fontWeight={700} sx={{ mb: 3 }} variant="h6">
            {t("recentTransactions")}
          </Typography>

          {transactions.length > 0 ? (
            <Box>
              {transactions.map((tx) => (
                <TransactionItem key={tx.id}>
                  <Box>
                    <Typography fontWeight={700} variant="subtitle2">
                      {tx.description}
                    </Typography>
                    <Typography
                      sx={{ color: "text.secondary" }}
                      variant="caption"
                    >
                      {tx.date}
                    </Typography>
                  </Box>
                  <Typography
                    fontWeight={900}
                    sx={{
                      color: tx.amount.startsWith("+")
                        ? "success.main"
                        : "error.main",
                    }}
                    variant="subtitle1"
                  >
                    {tx.amount}
                  </Typography>
                </TransactionItem>
              ))}
            </Box>
          ) : (
            <Typography
              sx={{ color: "text.secondary", py: 4, textAlign: "center" }}
              variant="body2"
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
