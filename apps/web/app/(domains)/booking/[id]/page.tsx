import { PageContainer, Button } from "@pegasus/ui";
import { useBookingDetail } from "@pegasus/booking";
import { BookingDetailClient } from "./BookingDetailClient";

type BookingDetailPageProps = {
  params: {
    id: string;
  };
};

export default function BookingDetailPage({ params }: BookingDetailPageProps) {
  return <BookingDetailClient id={params.id} />;
}

