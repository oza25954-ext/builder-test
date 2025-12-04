import type { ComponentType, ReactNode } from "react";

import { PageContainer, Button } from "@pegasus/design-system";

import { ProfileCard } from "../components/ProfileCard";
import { useProfile } from "../hooks/useProfile";

type ProfileScreenProps = {
  LinkComponent?: ComponentType<{ href: string; children: ReactNode }>;
};

export function ProfileScreen({ LinkComponent }: ProfileScreenProps = {}) {
  const { profile, loading, error } = useProfile();

  if (loading) {
    return (
      <PageContainer>
        <h1>Profilim</h1>
        <p style={{ marginTop: "24px" }}>Yükleniyor...</p>
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <h1>Profilim</h1>
        <p style={{ marginTop: "24px", color: "error" }}>Hata: {error}</p>
      </PageContainer>
    );
  }

  if (!profile) {
    return (
      <PageContainer>
        <h1>Profilim</h1>
        <p style={{ marginTop: "24px" }}>Profil bulunamadı</p>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <h1>Profilim</h1>
      <div style={{ marginTop: "24px" }}>
        <ProfileCard profile={profile} />
      </div>
      <div style={{ marginTop: "24px", display: "flex", gap: "16px" }}>
        {LinkComponent ? (
          <LinkComponent href="/profile/settings">
            <Button variant="contained" color="primary">
              Ayarlar
            </Button>
          </LinkComponent>
        ) : (
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.location.href = "/profile/settings";
              }
            }}
          >
            Ayarlar
          </Button>
        )}
        <Button variant="outlined" color="secondary">
          Profili Düzenle
        </Button>
      </div>
    </PageContainer>
  );
}
