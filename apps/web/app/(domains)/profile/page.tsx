"use client";

import Link from "next/link";

import { ProfileScreen } from "@pegasus/domain-profile";

const ProfilePage = () => {
  return <ProfileScreen LinkComponent={Link} />;
};

export default ProfilePage;
