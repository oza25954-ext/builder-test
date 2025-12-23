import { useGetProfileOverallQuery } from "../../api/profileApi";
import type { UserProfile } from "../../models/UserProfile";
import type { ProfileOverall } from "../../models/ProfileOverall";

/**
 * useProfile Hook - RTK Query Wrapper
 */

const mapProfileToUser = (data: ProfileOverall): UserProfile => {
  const { memberProfileResponse } = data;
  return {
    id: memberProfileResponse.member.memberId,
    firstName: memberProfileResponse.member.name,
    lastName: memberProfileResponse.member.surname,
    email: memberProfileResponse.email.email,
    phone: memberProfileResponse.contactNumber.fullPhoneNumber,
  };
};

export const useProfile = () => {
  const { data, isLoading, error, refetch } = useGetProfileOverallQuery();

  return {
    profile: data ? mapProfileToUser(data) : null,
    loading: isLoading,
    error: error ? "Profil yüklenirken hata oluştu" : null,
    refetch,
    rawProfile: data ?? null,
  };
};
