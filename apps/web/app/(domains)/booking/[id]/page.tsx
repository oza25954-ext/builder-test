"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { BookingDetailScreen } from "@pegasus/domain-booking";

type BookingDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const BookingDetailPage = ({ params }: BookingDetailPageProps) => {
  const router = useRouter();
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    params.then((resolvedParams) => {
      setId(resolvedParams.id);
    });
  }, [params]);

  if (!id) {
    return <div>Yükleniyor...</div>;
  }

  return (
    <BookingDetailScreen id={id} onNavigate={(path) => router.push(path)} />
  );
};

export default BookingDetailPage;
