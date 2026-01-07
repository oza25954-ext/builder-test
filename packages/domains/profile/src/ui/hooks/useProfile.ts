import type { ProfileOverall } from "../../models/ProfileOverall";

import { useGetProfileOverallQuery } from "../../api/profileApi";

export interface ProfileData {
  name: string;
  surname: string;
  startDate?: string;
  totalPoints?: number;
}

const mapProfileData = (data: ProfileOverall): ProfileData => {
  return {
    name: data.memberProfileResponse.member.name,
    surname: data.memberProfileResponse.member.surname,
    startDate: data.memberProfileResponse.member.startDate,
    totalPoints: data.memberCardDetailResponse.totalPoints,
  };
};

export const useProfile = () => {
  const { data, error, isLoading, refetch } = useGetProfileOverallQuery();

  return {
    error: error ? "Profil yüklenirken hata oluştu" : null,
    loading: isLoading,
    profile: data ? mapProfileData(data) : null,
    refetch,
  };
};
