export interface Member {
  memberId: string;
  name: string;
  surname: string;
  startDate: string;
  memberType: string;
  communicationLanguage: string;
  sourceCode: string;
  gameOpen: boolean;
  mernisClub: boolean;
  transferOpen: boolean;
}

export interface Email {
  id: number;
  email: string;
  preferred: boolean;
  status: boolean;
  type: string;
}

export interface ContactNumber {
  id: number;
  phone: {
    countryCode: string;
    areaCode: string;
    number: string;
  };
  fullPhoneNumber: string;
  preferred: boolean;
  status: boolean;
  type: string;
}

export interface MemberConsent {
  termsAndConditions: boolean;
  loyaltyCampaignsEmail: boolean;
  loyaltyCampaignsSms: boolean;
}

export interface MemberContact {
  seqId: number;
  name: string;
  surname: string;
  sex: string;
  birthDate: string;
  ssn: string;
  phone: {
    countryCode: string;
    areaCode: string;
    number: string;
  };
  email: string;
}

export interface MemberContactRelationship {
  memberId: string;
  name: string;
  surname: string;
  startDate: string;
  birthDate: string;
  memberType: string;
  communicationLanguage: string;
  sourceCode: string;
  gameOpen: boolean;
  mernisClub: boolean;
}

export interface MemberProfileResponse {
  member: Member;
  email: Email;
  contactNumber: ContactNumber;
  memberConsent: MemberConsent;
  memberContactList: MemberContact[];
  memberContactRelationshipList: MemberContactRelationship[];
  lastLoginFromDevice: boolean;
}

export interface MemberCardDetailResponse {
  totalPoints: number;
  totalPointsSinceEnrolment: number;
  redeemedMiles: number;
}

export interface ProfileOverall {
  memberProfileResponse: MemberProfileResponse;
  memberCardDetailResponse: MemberCardDetailResponse;
}
