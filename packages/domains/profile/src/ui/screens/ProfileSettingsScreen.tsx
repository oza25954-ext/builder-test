import { useState } from "react";

import { PageContainer, Button, Typography } from "@pegasus/design-system";

import { ProfileForm } from "../components/ProfileForm";
import { useProfileSettings } from "../hooks/useProfileSettings";

type ProfileSettingsScreenProps = {
  onNavigate?: (path: string) => void;
};

export function ProfileSettingsScreen({
  onNavigate,
}: ProfileSettingsScreenProps = {}) {
  const { settings, loading, error, updateSettings, isUpdating } =
    useProfileSettings();
  // Initialize local settings with lazy initializer - only runs once on mount
  // If settings loads asynchronously, we'll use a key prop to reset the form
  const [localSettings, setLocalSettings] = useState(() => settings ?? null);
  const [saveError, setSaveError] = useState<string | null>(null);

  if (loading && !localSettings) {
    return (
      <PageContainer>
        <Typography variant="h4" component="h1" gutterBottom>
          Profil Ayarları
        </Typography>
        <p style={{ marginTop: "24px" }}>Yükleniyor...</p>
      </PageContainer>
    );
  }

  if (error && !localSettings) {
    return (
      <PageContainer>
        <Typography variant="h4" component="h1" gutterBottom>
          Profil Ayarları
        </Typography>
        <p style={{ marginTop: "24px", color: "error" }}>Hata: {error}</p>
      </PageContainer>
    );
  }

  if (!localSettings) {
    return (
      <PageContainer>
        <Typography variant="h4" component="h1" gutterBottom>
          Profil Ayarları
        </Typography>
        <p style={{ marginTop: "24px" }}>Ayarlar bulunamadı</p>
      </PageContainer>
    );
  }

  const handleSave = async () => {
    if (!localSettings) return;

    setSaveError(null);
    try {
      await updateSettings(localSettings);
      if (onNavigate) {
        onNavigate("/profile");
      } else if (typeof window !== "undefined") {
        window.location.href = "/profile";
      }
    } catch (error) {
      console.error("Error saving settings:", error);
      setSaveError("Ayarlar kaydedilirken hata oluştu");
    }
  };

  const handleCancel = () => {
    if (onNavigate) {
      onNavigate("/profile");
    } else if (typeof window !== "undefined") {
      window.location.href = "/profile";
    }
  };

  return (
    <PageContainer>
      <Typography variant="h4" component="h1" gutterBottom>
        Profil Ayarları
      </Typography>

      {saveError && (
        <div style={{ marginTop: "16px", color: "error" }}>{saveError}</div>
      )}

      <div style={{ marginTop: "24px" }}>
        <ProfileForm
          key={settings ? JSON.stringify(settings) : "loading"}
          settings={localSettings ?? settings}
          onSettingsChange={setLocalSettings}
        />
      </div>

      <div
        style={{
          marginTop: "24px",
          display: "flex",
          gap: "16px",
        }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={handleSave}
          disabled={isUpdating}
        >
          {isUpdating ? "Kaydediliyor..." : "Kaydet"}
        </Button>
        <Button
          variant="outlined"
          color="secondary"
          onClick={handleCancel}
          disabled={isUpdating}
        >
          İptal
        </Button>
      </div>
    </PageContainer>
  );
}
