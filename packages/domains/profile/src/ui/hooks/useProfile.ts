import { useGetProfileOverallQuery } from "../../api/profileApi";

/**
 * useProfile Hook - RTK Query Wrapper
 */

export const useProfile = () => {
  const { data, isLoading, error, refetch } = useGetProfileOverallQuery();

  return {
    profile: data ?? null,
    loading: isLoading,
    error: error ? "Profil yüklenirken hata oluştu" : null,
    refetch,
  };
};
