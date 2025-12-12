import { PageContainer } from "@pegasus/design-system";

import { ProfileCard } from "../components/ProfileCard";
import { useProfile } from "../hooks/useProfile";

export const ProfileScreen = () => {
  const { profile, loading, error } = useProfile();

  const renderContent = () => {
    if (loading) {
      return <p style={{ marginTop: "24px" }}>Yükleniyor...</p>;
    }

    if (error) {
      return <p style={{ marginTop: "24px", color: "error" }}>Hata: {error}</p>;
    }

    if (!profile) {
      return <p style={{ marginTop: "24px" }}>Profil bulunamadı</p>;
    }

    return <ProfileCard profile={profile} />;
  };

  return (
    <PageContainer>
      <h1>Profilim</h1>
      {renderContent()}
    </PageContainer>
  );
};
