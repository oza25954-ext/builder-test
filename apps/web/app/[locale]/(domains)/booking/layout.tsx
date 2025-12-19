import { getBookingListMetadata } from "./metadata";

export const metadata = getBookingListMetadata();

const BookingLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <>{children}</>;
};

export default BookingLayout;
