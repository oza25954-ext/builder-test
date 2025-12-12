import type { ComponentType, ReactNode } from "react";

import { PageContainer, Button } from "@pegasus/design-system";

import { BookingCard } from "../components/BookingCard";
import { useBooking } from "../hooks/useBooking";

type BookingScreenProps = {
  LinkComponent?: ComponentType<{ href: string; children: ReactNode }>;
};

export const BookingScreen = ({ LinkComponent }: BookingScreenProps = {}) => {
  const { bookings, loading, error } = useBooking();

  if (loading) {
    return (
      <PageContainer>
        <h1>Rezervasyonlarım</h1>
        <p style={{ marginTop: "24px" }}>Yükleniyor...</p>
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <h1>Rezervasyonlarım</h1>
        <p style={{ marginTop: "24px", color: "error" }}>Hata: {error}</p>
      </PageContainer>
    );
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
        {bookings.length === 0 ? (
          <p>Henüz rezervasyonunuz bulunmamaktadır.</p>
        ) : (
          bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              {...booking}
              LinkComponent={LinkComponent}
            />
          ))
        )}
      </div>
      <div style={{ marginTop: "24px" }}>
        <Button variant="contained" color="primary">
          Yeni Rezervasyon
        </Button>
      </div>
    </PageContainer>
  );
};
