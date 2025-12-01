import { BookingDetailScreen } from "@pegasus/domain-booking";

type BookingDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BookingDetailPage({
  params,
}: BookingDetailPageProps) {
  const { id } = await params;
  return <BookingDetailScreen id={id} />;
}
