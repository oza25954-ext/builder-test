// Models
export type { UserProfile, ProfileSettings } from "./models/UserProfile";

// Schemas
export {
  profileSettingsSchema,
  transformToApiFormat,
  transformFromApiFormat,
} from "./schemas/profileSchema";
export type { ProfileSettingsFormData } from "./schemas/profileSchema";

// RTK Query API
export {
  profileApi,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useLazyGetProfileQuery,
  useLazyGetSettingsQuery,
} from "./api/profileApi";

// API Handlers (for Next.js API routes)
export {
  getProfile,
  updateProfile,
  getSettings,
  updateSettings,
} from "./api/handlers";

// UI Components
export { ProfileCard } from "./ui/components/ProfileCard";
export { ProfileForm } from "./ui/components/ProfileForm";

// UI Hooks
export { useProfile } from "./ui/hooks/useProfile";
export { useProfileSettings } from "./ui/hooks/useProfileSettings";

// UI Screens
export { ProfileScreen } from "./ui/screens/ProfileScreen";
export { ProfileSettingsScreen } from "./ui/screens/ProfileSettingsScreen";
