"use client";

import {
  PageContainer,
  Typography,
  PageLoading,
  ErrorDisplay,
} from "@pegasus/design-system";

import { ProfileCard } from "../components/ProfileCard";
import { useProfile } from "../hooks/useProfile";

export const ProfileScreen = () => {
  const { profile, loading, error, refetch } = useProfile();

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
        variant="h4"
        component="h1"
        gutterBottom
        sx={{ mt: 4, mb: 4 }}
      >
        Profilim
      </Typography>

      <ProfileCard profile={profile} />
    </PageContainer>
  );
};
