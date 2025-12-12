import { BookingDetailScreen } from "@pegasus/domain-booking";

type BookingDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const BookingDetailPage = async ({ params }: BookingDetailPageProps) => {
  const { id } = await params;

  return <BookingDetailScreen id={id} />;
};

export default BookingDetailPage;
