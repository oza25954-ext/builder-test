"use client";

import { useLocale, useTranslations } from "next-intl";

import { Avatar, Box, Typography } from "@pegasus/design-system";
import { useGetProfileOverallQuery } from "@pegasus/domain-profile";
import { formatDate } from "@pegasus/utils";

import {
  SidebarAvatarContainer,
  SidebarUserSection,
} from "../../layout/ProfileLayout.styled";

export const ProfileSidebarUser = () => {
  const t = useTranslations("profile.layout");
  const locale = useLocale();
  const { data: profile } = useGetProfileOverallQuery();

  return (
    <SidebarUserSection>
      <Box alignItems="center" display="flex" gap={2}>
        <SidebarAvatarContainer>
          <Avatar />
        </SidebarAvatarContainer>

        <Typography variant="h6">
          {profile
            ? `${profile.memberProfileResponse.member.name} ${profile.memberProfileResponse.member.surname}`
            : "---"}
        </Typography>
      </Box>

      <Typography variant="caption">
        {profile?.memberProfileResponse.member.startDate
          ? t("memberSince", {
              date: formatDate(
                profile.memberProfileResponse.member.startDate,
                locale,
              ),
            })
          : "---"}
      </Typography>
    </SidebarUserSection>
  );
};
