import { ProfileSettingsScreen } from "@pegasus/domain-profile";
import type { Metadata } from "next";

import { getProfileSettingsMetadata } from "../metadata";

export const metadata: Metadata = getProfileSettingsMetadata();

export default function ProfileSettingsPage() {
  return <ProfileSettingsScreen />;
}
