import { getProfileMetadata } from "./metadata";

export const metadata = getProfileMetadata();

export default function ProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
