// Models
export type { UserProfile } from "./models/UserProfile";

// RTK Query API
export {
  profileApi,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useLazyGetProfileQuery,
} from "./api/profileApi";

// API Handlers (for Next.js API routes)
export { getProfile, updateProfile } from "./api/handlers";

// UI Components
export { ProfileCard } from "./ui/components/ProfileCard";

// UI Hooks
export { useProfile } from "./ui/hooks/useProfile";

// UI Screens
export { ProfileScreen } from "./ui/screens/ProfileScreen";
