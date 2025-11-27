import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profilim - Pegasus Airlines",
  description: "Profil bilgilerinizi görüntüleyin ve düzenleyin",
};

export default function ProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
