import { getBookingListMetadata } from "./metadata";

export const metadata = getBookingListMetadata();

export default function BookingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
