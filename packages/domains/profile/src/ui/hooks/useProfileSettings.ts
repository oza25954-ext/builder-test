"use client";

import { useState, useEffect } from "react";
import type { ProfileSettings } from "../../core/models/UserProfile";

export const useProfileSettings = () => {
  const [settings, setSettings] = useState<ProfileSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        // Simüle edilmiş API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        const mockSettings: ProfileSettings = {
          language: "tr",
          currency: "TRY",
          notifications: {
            email: true,
            sms: false,
            push: true,
          },
          preferences: {
            seatPreference: "window",
          },
        };

        setSettings(mockSettings);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Bir hata oluştu");
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const updateSettings = async (updatedSettings: Partial<ProfileSettings>) => {
    if (!settings) return;

    try {
      setLoading(true);
      // Simüle edilmiş API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      setSettings({ ...settings, ...updatedSettings });
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Güncelleme başarısız");
    } finally {
      setLoading(false);
    }
  };

  return {
    settings,
    loading,
    error,
    updateSettings,
  };
};
