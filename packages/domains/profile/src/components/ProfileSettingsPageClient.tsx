"use client";

import { ProfileSettings } from "./ProfileSettings";
import { useProfileSettings } from "../hooks/useProfileSettings";
import { Button } from "@pegasus/design-system";
import { useState } from "react";

export function ProfileSettingsPageClient() {
  const { settings, loading, error, updateSettings } = useProfileSettings();
  const [localSettings, setLocalSettings] = useState(settings);

  if (loading && !localSettings) {
    return (
      <div style={{ padding: "24px" }}>
        <p>Yükleniyor...</p>
      </div>
    );
  }

  if (error && !localSettings) {
    return (
      <div style={{ padding: "24px" }}>
        <p style={{ color: "error" }}>Hata: {error}</p>
      </div>
    );
  }

  if (!localSettings) {
    return (
      <div style={{ padding: "24px" }}>
        <p>Ayarlar bulunamadı</p>
      </div>
    );
  }

  const handleSave = async () => {
    if (localSettings) {
      await updateSettings(localSettings);
    }
  };

  return (
    <>
      <ProfileSettings
        settings={localSettings}
        onSettingsChange={setLocalSettings}
      />
      <div
        style={{
          marginTop: "24px",
          display: "flex",
          gap: "16px",
          padding: "0 24px 24px",
        }}
      >
        <Button variant="contained" color="primary" onClick={handleSave}>
          Kaydet
        </Button>
        <Button variant="outlined" color="secondary">
          İptal
        </Button>
      </div>
    </>
  );
}
