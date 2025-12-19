import { getProfileMetadata } from "./metadata";

export const metadata = getProfileMetadata();

const ProfileLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <>{children}</>;
};

export default ProfileLayout;
