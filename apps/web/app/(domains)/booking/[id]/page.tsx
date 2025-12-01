import { BookingDetailScreen } from "@pegasus/domain-booking";

type BookingDetailPageProps = {
  params: {
    id: string;
  };
};

export default function BookingDetailPage({ params }: BookingDetailPageProps) {
  return <BookingDetailScreen id={params.id} />;
}
