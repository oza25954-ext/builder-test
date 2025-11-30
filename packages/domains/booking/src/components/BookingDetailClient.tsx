"use client";

import { PageContainer, Button } from "@pegasus/design-system";
import { useBookingDetail } from "../hooks/useBookingDetail";

type BookingDetailClientProps = {
  id: string;
};

export function BookingDetailClient({ id }: BookingDetailClientProps) {
  const { booking, loading, error } = useBookingDetail(id);

  if (loading) {
    return (
      <PageContainer>
        <p>Yükleniyor...</p>
      </PageContainer>
    );
  }

  if (error || !booking) {
    return (
      <PageContainer>
        <p>Hata: {error || "Rezervasyon bulunamadı"}</p>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <h1>Rezervasyon Detayı</h1>
      <div style={{ marginTop: "24px" }}>
        <p>
          <strong>Rezervasyon ID:</strong> {booking.id}
        </p>
        <p>
          <strong>Uçuş Numarası:</strong> {booking.flightNumber}
        </p>
        <p>
          <strong>Kalkış:</strong> {booking.origin}
        </p>
        <p>
          <strong>Varış:</strong> {booking.destination}
        </p>
        <p>
          <strong>Tarih:</strong> {booking.date}
        </p>
        <p>
          <strong>Kalkış Saati:</strong> {booking.departureTime}
        </p>
        <p>
          <strong>Varış Saati:</strong> {booking.arrivalTime}
        </p>
        <p>
          <strong>Süre:</strong> {booking.duration}
        </p>
        <p>
          <strong>Fiyat:</strong> {booking.price} {booking.currency}
        </p>
        <p>
          <strong>Durum:</strong> {booking.status}
        </p>
      </div>
      <div style={{ marginTop: "24px", display: "flex", gap: "16px" }}>
        <Button variant="contained" color="primary">
          Bilet İndir
        </Button>
        <Button variant="outlined" color="secondary">
          İptal Et
        </Button>
      </div>
    </PageContainer>
  );
}
