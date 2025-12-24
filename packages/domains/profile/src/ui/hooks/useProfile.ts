import type { ProfileOverall } from "../../models/ProfileOverall";
import type { UserProfile } from "../../models/UserProfile";

import { useGetProfileOverallQuery } from "../../api/profileApi";

/**
 * useProfile Hook - RTK Query Wrapper
 */

const mapProfileToUser = (data: ProfileOverall): UserProfile => {
  const { memberProfileResponse } = data;
  return {
    email: memberProfileResponse.email.email,
    firstName: memberProfileResponse.member.name,
    id: memberProfileResponse.member.memberId,
    lastName: memberProfileResponse.member.surname,
    phone: memberProfileResponse.contactNumber.fullPhoneNumber,
  };
};

export const useProfile = () => {
  const { data, error, isLoading, refetch } = useGetProfileOverallQuery();

  return {
    error: error ? "Profil yüklenirken hata oluştu" : null,
    loading: isLoading,
    profile: data ? mapProfileToUser(data) : null,
    rawProfile: data ?? null,
    refetch,
  };
};
