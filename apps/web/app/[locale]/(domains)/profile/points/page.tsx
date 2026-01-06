import { useTranslations } from "next-intl";

import { Box } from "@pegasus/design-system";
import { PointStatus } from "@pegasus/domain-profile";

const BENEFITS_CONFIG = [
  {
    icon: "/icons/benefit-winter.svg",
    id: 1,
    labelKey: "benefits.winter",
    points: "2000",
  },
  {
    icon: "/icons/benefit-summer.svg",
    id: 2,
    labelKey: "benefits.summer",
    points: "2000",
  },
  {
    icon: "/icons/benefit-flex.svg",
    id: 3,
    labelKey: "benefits.flex",
    points: "2925",
  },
  {
    icon: "/icons/benefit-sandwich.svg",
    id: 4,
    labelKey: "benefits.sandwich",
    points: "3520",
  },
  {
    icon: "/icons/benefit-seat.svg",
    id: 22,
    labelKey: "benefits.seat",
    points: "6400",
  },
  {
    icon: "/icons/benefit-baggage.svg",
    id: 6,
    labelKey: "benefits.baggage",
    points: "9900",
  },
] as const;

const PointsPage = () => {
  const ts = useTranslations("profile.points.status");

  const benefits = BENEFITS_CONFIG.map((benefit) => ({
    icon: benefit.icon,
    id: benefit.id,
    label: ts(benefit.labelKey),
    points: ts("pointsPerItem", { points: benefit.points }),
  }));

  return (
    <Box sx={{ py: 2 }}>
      <PointStatus
        benefitMessage={ts("benefitMessage")}
        benefits={benefits}
        disclaimer={ts("disclaimer")}
        domesticLabel={ts("domestic")}
        internationalLabel={ts("international")}
        noPointsText={ts("noPoints")}
        title={ts("title")}
      />
    </Box>
  );
};

export default PointsPage;
