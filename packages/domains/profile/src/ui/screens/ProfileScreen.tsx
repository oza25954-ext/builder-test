"use client";

import {
  ErrorDisplay,
  PageContainer,
  PageLoading,
  Typography,
} from "@pegasus/design-system";

import { ProfileCard } from "../components/ProfileCard";
import { useProfile } from "../hooks/useProfile";

export const ProfileScreen = () => {
  const { error, loading, profile, refetch } = useProfile();

  if (loading) {
    return <PageLoading message="Profil yükleniyor..." />;
  }

  if (error) {
    return <ErrorDisplay error={error} onRetry={refetch} />;
  }

  if (!profile) {
    return (
      <PageContainer>
        <Typography variant="body1">Profil bulunamadı</Typography>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Typography
        component="h1"
        gutterBottom
        sx={{ mb: 4, mt: 4 }}
        variant="h4"
      >
        Profilim
      </Typography>

      <ProfileCard profile={profile} />
    </PageContainer>
  );
};
