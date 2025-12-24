export interface ContactNumber {
  fullPhoneNumber: string;
  id: number;
  phone: {
    areaCode: string;
    countryCode: string;
    number: string;
  };
  preferred: boolean;
  status: boolean;
  type: string;
}

export interface Email {
  email: string;
  id: number;
  preferred: boolean;
  status: boolean;
  type: string;
}

export interface Member {
  communicationLanguage: string;
  gameOpen: boolean;
  memberId: string;
  memberType: string;
  mernisClub: boolean;
  name: string;
  sourceCode: string;
  startDate: string;
  surname: string;
  transferOpen: boolean;
}

export interface MemberCardDetailResponse {
  redeemedMiles: number;
  totalPoints: number;
  totalPointsSinceEnrolment: number;
}

export interface MemberConsent {
  loyaltyCampaignsEmail: boolean;
  loyaltyCampaignsSms: boolean;
  termsAndConditions: boolean;
}

export interface MemberContact {
  birthDate: string;
  email: string;
  name: string;
  phone: {
    areaCode: string;
    countryCode: string;
    number: string;
  };
  seqId: number;
  sex: string;
  ssn: string;
  surname: string;
}

export interface MemberContactRelationship {
  birthDate: string;
  communicationLanguage: string;
  gameOpen: boolean;
  memberId: string;
  memberType: string;
  mernisClub: boolean;
  name: string;
  sourceCode: string;
  startDate: string;
  surname: string;
}

export interface MemberProfileResponse {
  contactNumber: ContactNumber;
  email: Email;
  lastLoginFromDevice: boolean;
  member: Member;
  memberConsent: MemberConsent;
  memberContactList: MemberContact[];
  memberContactRelationshipList: MemberContactRelationship[];
}

export interface ProfileOverall {
  memberCardDetailResponse: MemberCardDetailResponse;
  memberProfileResponse: MemberProfileResponse;
}
