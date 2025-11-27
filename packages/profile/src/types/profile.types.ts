export type UserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  nationality?: string;
  avatar?: string;
};

export type ProfileSettings = {
  language: string;
  currency: string;
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  preferences: {
    seatPreference?: "window" | "aisle" | "middle";
    mealPreference?: string;
  };
};

