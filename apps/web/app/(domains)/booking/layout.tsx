import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rezervasyonlarım - Pegasus Airlines",
  description: "Rezervasyonlarınızı görüntüleyin ve yönetin",
};

export default function BookingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}

