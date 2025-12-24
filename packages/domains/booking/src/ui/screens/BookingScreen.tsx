"use client";

import { PageContainer } from "@pegasus/design-system";

import { BookingCard } from "../components/BookingCard";
import { useBooking } from "../hooks/useBooking";

export const BookingScreen = () => {
  const { bookings, error, loading } = useBooking();

  if (loading) {
    return <p style={{ marginTop: "24px" }}>Yükleniyor...</p>;
  }

  if (error) {
    return <p style={{ color: "error", marginTop: "24px" }}>Hata: {error}</p>;
  }

  return (
    <PageContainer>
      <h1>Rezervasyonlarım</h1>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          marginTop: "24px",
        }}
      >
        {bookings.map((booking) => (
          <BookingCard key={booking.id} {...booking} />
        ))}
      </div>
    </PageContainer>
  );
};
