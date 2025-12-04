"use client";

import Link from "next/link";

import { ProfileScreen } from "@pegasus/domain-profile";

export default function ProfilePage() {
  return <ProfileScreen LinkComponent={Link} />;
}
