import { BookingDetailScreen } from "@pegasus/domain-booking";
import type { Metadata } from "next";

import { getBookingDetailMetadata } from "../metadata";

type BookingDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({
  params,
}: BookingDetailPageProps): Promise<Metadata> {
  return getBookingDetailMetadata();
}

export default async function BookingDetailPage({
  params,
}: BookingDetailPageProps) {
  const { id } = await params;
  return <BookingDetailScreen id={id} />;
}
