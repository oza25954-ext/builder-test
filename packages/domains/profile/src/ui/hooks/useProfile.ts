"use client";

import {
  useGetProfileQuery,
  useUpdateProfileMutation,
} from "../../api/profileApi";

import type { UserProfile } from "../../models/UserProfile";

/**
 * useProfile Hook - RTK Query Wrapper
 */

export const useProfile = () => {
  const { data, isLoading, error, refetch } = useGetProfileQuery();
  const [updateProfileMutation, { isLoading: isUpdating }] =
    useUpdateProfileMutation();

  const updateProfile = async (profile: Partial<UserProfile>) => {
    try {
      await updateProfileMutation(profile).unwrap();
    } catch (err) {
      console.error("Failed to update profile:", err);
      throw err;
    }
  };

  return {
    profile: data ?? null,
    loading: isLoading,
    error: error ? "Profil yüklenirken hata oluştu" : null,
    refetch,
    updateProfile,
    isUpdating,
  };
};
