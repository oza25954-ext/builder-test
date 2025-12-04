"use client";

import { useRouter } from "next/navigation";

import { ProfileSettingsScreen } from "@pegasus/domain-profile";

export default function ProfileSettingsPage() {
  const router = useRouter();
  return <ProfileSettingsScreen onNavigate={(path) => router.push(path)} />;
}
