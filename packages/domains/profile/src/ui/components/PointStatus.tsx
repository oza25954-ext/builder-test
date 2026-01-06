"use client";

import { useState } from "react";

import {
  alpha,
  Box,
  Card,
  styled,
  Typography,
  useTheme,
} from "@pegasus/design-system";

import { useGetProfileOverallQuery } from "../../api/profileApi";

const Container = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderRadius: "4px",
  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.05)",
  padding: theme.spacing(4),
}));

const Header = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  marginBottom: "32px",
});

const StatusRow = styled(Box)({
  alignItems: "center",
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "32px",
});

const PointsPill = styled(Box)(({ theme }) => ({
  alignItems: "center",
  backgroundColor: theme.palette.grey[100],
  borderRadius: "100px",
  display: "flex",
  gap: "16px",
  padding: "4px 32px 4px 6px",
}));

const PointsText = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
  fontSize: "48px",
  fontWeight: 700,
  lineHeight: 1,
}));

const ToggleContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  borderRadius: "100px",
  display: "flex",
  padding: "4px",
}));

const ToggleButton = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>(({ active, theme }) => ({
  backgroundColor: active ? theme.palette.common.white : "transparent",
  borderRadius: "100px",
  boxShadow: active ? "0 4px 12px rgba(0,0,0,0.08)" : "none",
  color: active ? theme.palette.text.primary : theme.palette.grey[600],
  cursor: "pointer",
  fontSize: "15px",
  fontWeight: 700,
  minWidth: "120px",
  padding: "12px 32px",
  textAlign: "center",
  transition: "all 0.3s ease",
}));

const TimelineWrapper = styled(Box)({
  marginTop: "40px",
  padding: "0 20px",
  position: "relative",
});

const TimelineBar = styled(Box)(({ theme }) => ({
  "&::after": {
    backgroundColor: theme.palette.primary.main,
    borderRadius: "3px",
    content: '""',
    height: "100%",
    left: 0,
    position: "absolute",
    top: 0,
    width: "0%",
  },
  backgroundColor: theme.palette.grey[300],
  borderRadius: "3px",
  height: "6px",
  marginBottom: "16px",
  position: "relative",
}));

const TimelineAirplane = styled(Box)({
  left: "-12px",
  position: "absolute",
  top: "-10px",
  zIndex: 3,
});

const BenefitList = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  position: "relative",
});

const BenefitItem = styled(Box)({
  alignItems: "center",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  textAlign: "center",
  width: "100px",
});

const BenefitIconWrapper = styled(Box)(({ theme }) => ({
  "&::after": {
    backgroundColor: theme.palette.grey[300],
    borderRadius: "50%",
    content: '""',
    height: "8px",
    left: "calc(50% - 4px)",
    position: "absolute",
    top: "-42px",
    width: "8px",
  },
  "&::before": {
    backgroundColor: theme.palette.grey[300],
    content: '""',
    height: "38px",
    left: "50%",
    position: "absolute",
    top: "-38px",
    width: "2px",
  },
  alignItems: "center",
  backgroundColor: theme.palette.common.white,
  border: `1px solid ${theme.palette.grey[300]}`,
  borderRadius: "50%",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  display: "flex",
  height: "64px",
  justifyContent: "center",
  marginBottom: "16px",
  position: "relative",
  width: "64px",
  zIndex: 2,
}));

const DisclaimerBox = styled(Box)(({ theme }) => ({
  backgroundColor: alpha(theme.palette.primary.main, 0.08),
  borderLeft: `5px solid ${theme.palette.primary.main}`,
  borderRadius: "4px",
  display: "flex",
  gap: "16px",
  marginTop: "40px",
  padding: theme.spacing(3, 4),
}));

interface PointStatusProps {
  benefitMessage: string;
  benefits: Array<{
    icon: string;
    id: number;
    label: string;
    points: string;
  }>;
  disclaimer: string;
  domesticLabel: string;
  internationalLabel: string;
  noPointsText: string;
  title: string;
  points?: number;
}

export const PointStatus = ({
  benefitMessage,
  benefits,
  disclaimer,
  domesticLabel,
  internationalLabel,
  noPointsText,
  title,
}: PointStatusProps) => {
  const [activeTab, setActiveTab] = useState("domestic");
  const { data: overall } = useGetProfileOverallQuery();
  const theme = useTheme();

  return (
    <Container>
      <Header>
        <Typography
          sx={{ color: theme.palette.text.primary, fontWeight: 800 }}
          variant="h4"
        >
          {title}
        </Typography>
        <Typography
          sx={{ color: theme.palette.grey[700], fontWeight: 700 }}
          variant="h6"
        >
          {noPointsText}
        </Typography>
      </Header>

      <StatusRow>
        <PointsPill>
          <img alt="" height={56} src="/icons/coin-gold.svg" width={56} />
          <PointsText>
            {overall?.memberCardDetailResponse?.totalPoints?.toLocaleString() ??
              "0.00"}
          </PointsText>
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
        sx={{ color: theme.palette.text.primary, fontWeight: 500, mb: 6 }}
        variant="body1"
      >
        {benefitMessage}
      </Typography>

      <TimelineWrapper>
        <TimelineBar>
          <TimelineAirplane>
            <img alt="" src="/icons/timeline-airplane.svg" width={48} />
          </TimelineAirplane>
        </TimelineBar>

        <BenefitList>
          {benefits.map((benefit) => (
            <BenefitItem key={benefit.id}>
              <BenefitIconWrapper>
                <img alt={benefit.label} src={benefit.icon} width={32} />
              </BenefitIconWrapper>
              <Typography
                sx={{
                  color: theme.palette.text.primary,
                  display: "block",
                  fontWeight: 800,
                  mb: 0.5,
                }}
                variant="body2"
              >
                {benefit.label}
              </Typography>
              <Typography
                sx={{ color: theme.palette.grey[600], fontWeight: 500 }}
                variant="caption"
              >
                {benefit.points}
              </Typography>
            </BenefitItem>
          ))}
        </BenefitList>
      </TimelineWrapper>

      <DisclaimerBox>
        <Box sx={{ mt: 0.5 }}>
          <img alt="" src="/icons/info-asterisk.svg" width={16} />
        </Box>
        <Typography
          sx={{
            color: theme.palette.text.primary,
            fontSize: "14px",
            lineHeight: 1.6,
          }}
          variant="caption"
        >
          {disclaimer}
        </Typography>
      </DisclaimerBox>
    </Container>
  );
};
