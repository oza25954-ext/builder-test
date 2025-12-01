import type { UserProfile, ProfileSettings } from "../models/UserProfile";

// API service functions - gerçek uygulamada fetch/axios kullanılacak

export const profileApi = {
  async getProfile(): Promise<UserProfile> {
    // Mock implementation
    return {
      id: "1",
      firstName: "Ahmet",
      lastName: "Yılmaz",
      email: "ahmet.yilmaz@example.com",
      phone: "+90 555 123 4567",
      dateOfBirth: "1990-01-15",
      nationality: "TR",
    };
  },

  async updateProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
    // Mock implementation
    console.log("Updating profile:", profile);
    return {
      id: "1",
      firstName: profile.firstName || "Ahmet",
      lastName: profile.lastName || "Yılmaz",
      email: profile.email || "ahmet.yilmaz@example.com",
      phone: profile.phone,
      dateOfBirth: profile.dateOfBirth,
      nationality: profile.nationality,
    };
  },

  async getSettings(): Promise<ProfileSettings> {
    // Mock implementation
    return {
      language: "tr",
      currency: "TRY",
      notifications: {
        email: true,
        sms: false,
        push: true,
      },
      preferences: {
        seatPreference: "window",
      },
    };
  },

  async updateSettings(
    settings: Partial<ProfileSettings>,
  ): Promise<ProfileSettings> {
    // Mock implementation
    console.log("Updating settings:", settings);
    return {
      language: settings.language || "tr",
      currency: settings.currency || "TRY",
      notifications: settings.notifications || {
        email: true,
        sms: false,
        push: true,
      },
      preferences: settings.preferences || {},
    };
  },
};
