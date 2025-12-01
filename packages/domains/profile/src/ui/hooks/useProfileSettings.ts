"use client";

import {
  useGetSettingsQuery,
  useUpdateSettingsMutation,
} from "../../api/profileApi";

import type { ProfileSettings } from "../../models/UserProfile";

/**
 * useProfileSettings Hook - RTK Query Wrapper
 */

export const useProfileSettings = () => {
  const { data, isLoading, error, refetch } = useGetSettingsQuery();
  const [updateSettingsMutation, { isLoading: isUpdating }] =
    useUpdateSettingsMutation();

  const updateSettings = async (settings: Partial<ProfileSettings>) => {
    try {
      await updateSettingsMutation(settings).unwrap();
    } catch (err) {
      console.error("Failed to update settings:", err);
      throw err;
    }
  };

  return {
    settings: data ?? null,
    loading: isLoading,
    error: error ? "Ayarlar yüklenirken hata oluştu" : null,
    refetch,
    updateSettings,
    isUpdating,
  };
};
