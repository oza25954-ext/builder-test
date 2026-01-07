"use client";

import { useLocale, useTranslations } from "next-intl";

import { Avatar, Box, Typography } from "@pegasus/design-system";
import { useProfile } from "@pegasus/domain-profile";
import { formatDate } from "@pegasus/utils";

import {
  SidebarAvatarContainer,
  SidebarUserSection,
} from "../../layout/ProfileLayout.styled";

export const ProfileSidebarUser = () => {
  const t = useTranslations("profile.layout");
  const locale = useLocale();
  const { profile } = useProfile();

  return (
    <SidebarUserSection>
      <Box alignItems="center" display="flex" gap={2}>
        <SidebarAvatarContainer>
          <Avatar />
        </SidebarAvatarContainer>

        <Typography variant="h6">
          {profile ? `${profile.name} ${profile.surname}` : "---"}
        </Typography>
      </Box>

      <Typography variant="caption">
        {profile?.startDate
          ? t("memberSince", {
              date: formatDate(profile.startDate, locale),
            })
          : "---"}
      </Typography>
    </SidebarUserSection>
  );
};
