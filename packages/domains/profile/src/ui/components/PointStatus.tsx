"use client";

import { Box, styled, Typography, Card } from "@pegasus/design-system";
import { useState } from "react";

const Container = styled(Card)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: "4px",
  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.05)",
  backgroundColor: theme.palette.background.paper,
}));

const Header = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  marginBottom: "24px",
});

const StatusRow = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "32px",
});

const PointsPill = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: "8px 24px 8px 12px",
  backgroundColor: theme.palette.grey[50],
  borderRadius: "100px",
  gap: "12px",
}));

const PointsText = styled(Typography)(({ theme }) => ({
  fontSize: "36px",
  fontWeight: 700,
  color: theme.palette.secondary.main,
  lineHeight: 1,
}));

const ToggleContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  backgroundColor: theme.palette.grey[100],
  borderRadius: "100px",
  padding: "4px",
  gap: "4px",
}));

const ToggleButton = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>(({ theme, active }) => ({
  padding: "8px 24px",
  borderRadius: "100px",
  fontSize: "14px",
  fontWeight: 600,
  cursor: "pointer",
  transition: "all 0.2s ease",
  backgroundColor: active ? theme.palette.background.paper : "transparent",
  color: active ? theme.palette.text.primary : theme.palette.text.secondary,
  boxShadow: active ? "0 2px 8px rgba(0,0,0,0.1)" : "none",
}));

const TimelineWrapper = styled(Box)({
  marginTop: "40px",
  position: "relative",
  padding: "0 20px",
});

const TimelineBar = styled(Box)(({ theme }) => ({
  height: "4px",
  backgroundColor: theme.palette.grey[300],
  borderRadius: "2px",
  position: "relative",
  marginBottom: "12px",
}));

const TimelineAirplane = styled(Box)({
  position: "absolute",
  top: "-15px",
  left: "-10px",
  zIndex: 3,
});

const BenefitList = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  position: "relative",
});

const BenefitItem = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  width: "100px",
  position: "relative",
});

const BenefitIconWrapper = styled(Box)(({ theme }) => ({
  width: "56px",
  height: "56px",
  borderRadius: "50%",
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.grey[300]}`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "12px",
  position: "relative",
  zIndex: 2,
  "&::before": {
    content: '""',
    position: "absolute",
    top: "-30px",
    left: "50%",
    width: "1px",
    height: "26px",
    backgroundColor: theme.palette.grey[300],
  },
}));

const DisclaimerBox = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.warning.light,
  padding: theme.spacing(2, 3),
  borderRadius: "4px",
  display: "flex",
  gap: "12px",
  marginTop: "32px",
  borderLeft: `3px solid ${theme.palette.primary.main}`,
}));

interface PointStatusProps {
  title: string;
  noPointsText: string;
  domesticLabel: string;
  internationalLabel: string;
  benefitMessage: string;
  disclaimer: string;
  benefits: Array<{
    id: number;
    label: string;
    points: string;
    icon: string;
  }>;
}

export const PointStatus = ({
  title,
  noPointsText,
  domesticLabel,
  internationalLabel,
  benefitMessage,
  disclaimer,
  benefits,
}: PointStatusProps) => {
  const [activeTab, setActiveTab] = useState("domestic");

  return (
    <Container>
      <Header>
        <Typography variant="h5" fontWeight={700}>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {noPointsText}
        </Typography>
      </Header>

      <StatusRow>
        <PointsPill>
          <img src="/icons/coin-gold.svg" alt="" width={56} height={56} />
          <PointsText>0.00</PointsText>
        </PointsPill>

        <ToggleContainer>
          <ToggleButton
            active={activeTab === "domestic"}
            onClick={() => setActiveTab("domestic")}
          >
            {domesticLabel}
          </ToggleButton>
          <ToggleButton
            active={activeTab === "international"}
            onClick={() => setActiveTab("international")}
          >
            {internationalLabel}
          </ToggleButton>
        </ToggleContainer>
      </StatusRow>

      <Typography variant="body2" fontWeight={600} sx={{ mb: 4 }}>
        {benefitMessage}
      </Typography>

      <TimelineWrapper>
        <TimelineBar>
          <TimelineAirplane>
            <img src="/icons/timeline-airplane.svg" alt="" width={48} />
          </TimelineAirplane>
        </TimelineBar>

        <BenefitList>
          {benefits.map((benefit) => (
            <BenefitItem key={benefit.id}>
              <BenefitIconWrapper>
                <img src={benefit.icon} alt={benefit.label} width={32} />
              </BenefitIconWrapper>
              <Typography
                variant="caption"
                fontWeight={700}
                sx={{ display: "block", mb: 0.5 }}
              >
                {benefit.label}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {benefit.points}
              </Typography>
            </BenefitItem>
          ))}
        </BenefitList>
      </TimelineWrapper>

      <DisclaimerBox>
        <Box sx={{ mt: 0.5 }}>
          <img src="/icons/info-asterisk.svg" alt="" width={16} />
        </Box>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ lineHeight: 1.5 }}
        >
          {disclaimer}
        </Typography>
      </DisclaimerBox>
    </Container>
  );
};
