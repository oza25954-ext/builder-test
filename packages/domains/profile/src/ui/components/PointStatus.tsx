"use client";

import {
  Box,
  styled,
  Typography,
  Card,
  useTheme,
  alpha,
} from "@pegasus/design-system";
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
  gap: "8px",
  marginBottom: "32px",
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
  padding: "4px 32px 4px 6px",
  backgroundColor: theme.palette.grey[100],
  borderRadius: "100px",
  gap: "16px",
}));

const PointsText = styled(Typography)(({ theme }) => ({
  fontSize: "48px",
  fontWeight: 700,
  color: theme.palette.secondary.main,
  lineHeight: 1,
}));

const ToggleContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  backgroundColor: theme.palette.grey[100],
  borderRadius: "100px",
  padding: "4px",
}));

const ToggleButton = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>(({ theme, active }) => ({
  padding: "12px 32px",
  borderRadius: "100px",
  fontSize: "15px",
  fontWeight: 700,
  cursor: "pointer",
  transition: "all 0.3s ease",
  backgroundColor: active ? theme.palette.common.white : "transparent",
  color: active ? theme.palette.text.primary : theme.palette.grey[600],
  boxShadow: active ? "0 4px 12px rgba(0,0,0,0.08)" : "none",
  textAlign: "center",
  minWidth: "120px",
}));

const TimelineWrapper = styled(Box)({
  marginTop: "40px",
  position: "relative",
  padding: "0 20px",
});

const TimelineBar = styled(Box)(({ theme }) => ({
  height: "6px",
  backgroundColor: theme.palette.grey[300],
  borderRadius: "3px",
  position: "relative",
  marginBottom: "16px",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    width: "0%",
    backgroundColor: theme.palette.primary.main,
    borderRadius: "3px",
  },
}));

const TimelineAirplane = styled(Box)({
  position: "absolute",
  top: "-10px",
  left: "-12px",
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
  width: "64px",
  height: "64px",
  borderRadius: "50%",
  backgroundColor: theme.palette.common.white,
  border: `1px solid ${theme.palette.grey[300]}`,
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "16px",
  position: "relative",
  zIndex: 2,
  "&::before": {
    content: '""',
    position: "absolute",
    top: "-38px",
    left: "50%",
    width: "2px",
    height: "38px",
    backgroundColor: theme.palette.grey[300],
  },
  "&::after": {
    content: '""',
    position: "absolute",
    top: "-42px",
    left: "calc(50% - 4px)",
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: theme.palette.grey[300],
  },
}));

const DisclaimerBox = styled(Box)(({ theme }) => ({
  backgroundColor: alpha(theme.palette.primary.main, 0.08),
  padding: theme.spacing(3, 4),
  borderRadius: "4px",
  display: "flex",
  gap: "16px",
  marginTop: "40px",
  borderLeft: `5px solid ${theme.palette.primary.main}`,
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
  const theme = useTheme();

  return (
    <Container>
      <Header>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, color: theme.palette.text.primary }}
        >
          {title}
        </Typography>
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, color: theme.palette.grey[700] }}
        >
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

      <Typography
        variant="body1"
        sx={{ mb: 6, fontWeight: 500, color: theme.palette.text.primary }}
      >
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
                variant="body2"
                sx={{
                  display: "block",
                  mb: 0.5,
                  fontWeight: 800,
                  color: theme.palette.text.primary,
                }}
              >
                {benefit.label}
              </Typography>
              <Typography
                variant="caption"
                sx={{ fontWeight: 500, color: theme.palette.grey[600] }}
              >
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
          sx={{
            lineHeight: 1.6,
            fontSize: "14px",
            color: theme.palette.text.primary,
          }}
        >
          {disclaimer}
        </Typography>
      </DisclaimerBox>
    </Container>
  );
};
