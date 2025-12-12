import { z } from "zod";

export const profileSettingsSchema = z.object({
  language: z.enum(["tr", "en"]).refine((val) => val, {
    message: "Geçerli bir dil seçiniz",
  }),
  currency: z.enum(["TRY", "EUR", "USD"]).refine((val) => val, {
    message: "Geçerli bir para birimi seçiniz",
  }),
  notifications: z.object({
    email: z.boolean(),
    sms: z.boolean(),
    push: z.boolean(),
  }),
  preferences: z.object({
    seatPreference: z
      .enum(["window", "aisle", "middle"])
      .optional()
      .or(z.literal("")),
  }),
});

export type ProfileSettingsFormData = z.infer<typeof profileSettingsSchema>;

// Transform function to convert form data to API format
export const transformToApiFormat = (
  data: ProfileSettingsFormData,
): ProfileSettingsFormData => {
  return {
    ...data,
    preferences: {
      ...data.preferences,
      seatPreference:
        data.preferences.seatPreference === ""
          ? undefined
          : data.preferences.seatPreference,
    },
  };
};

// API response interface for type safety
interface ApiProfileSettings {
  language?: string;
  currency?: string;
  notifications?: {
    email?: boolean;
    sms?: boolean;
    push?: boolean;
  };
  preferences?: {
    seatPreference?: string;
  };
}

// Transform function to convert API data to form format
export const transformFromApiFormat = (
  data: ApiProfileSettings,
): ProfileSettingsFormData => {
  return {
    language: (data.language as "tr" | "en") || "tr",
    currency: (data.currency as "TRY" | "EUR" | "USD") || "TRY",
    notifications: {
      email: data.notifications?.email ?? true,
      sms: data.notifications?.sms ?? false,
      push: data.notifications?.push ?? false,
    },
    preferences: {
      seatPreference:
        (data.preferences?.seatPreference as
          | ""
          | "window"
          | "aisle"
          | "middle"
          | undefined) || "",
    },
  };
};
