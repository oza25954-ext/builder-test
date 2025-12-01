"use client";

import { useState, useEffect } from "react";
import type { UserProfile } from "../../core/models/UserProfile";

export const useProfile = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        // Simüle edilmiş API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        const mockProfile: UserProfile = {
          id: "1",
          firstName: "Ahmet",
          lastName: "Yılmaz",
          email: "ahmet.yilmaz@example.com",
          phone: "+90 555 123 4567",
          dateOfBirth: "1990-01-15",
          nationality: "TR",
        };

        setProfile(mockProfile);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Bir hata oluştu");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const updateProfile = async (updatedProfile: Partial<UserProfile>) => {
    if (!profile) return;

    try {
      setLoading(true);
      // Simüle edilmiş API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      setProfile({ ...profile, ...updatedProfile });
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Güncelleme başarısız");
    } finally {
      setLoading(false);
    }
  };

  return {
    profile,
    loading,
    error,
    updateProfile,
  };
};
