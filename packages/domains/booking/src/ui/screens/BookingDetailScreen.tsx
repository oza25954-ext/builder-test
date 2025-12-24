"use client";

import {
  Card,
  CardContent,
  Chip,
  PageContainer,
  Typography,
} from "@pegasus/design-system";

import { useBookingDetail } from "../hooks/useBookingDetail";

type BookingDetailScreenProps = {
  id: string;
};

export const BookingDetailScreen = ({ id }: BookingDetailScreenProps) => {
  const { booking, error, loading } = useBookingDetail(id);

  if (loading) {
    return <p>Yükleniyor...</p>;
  }

  if (error || !booking) {
    return (
      <p style={{ color: "error" }}>
        Hata: {error || "Rezervasyon bulunamadı"}
      </p>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "cancelled": {
        return "error";
      }
      case "confirmed": {
        return "success";
      }
      case "pending": {
        return "warning";
      }
      default: {
        return "default";
      }
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "cancelled": {
        return "İptal Edildi";
      }
      case "confirmed": {
        return "Onaylandı";
      }
      case "pending": {
        return "Beklemede";
      }
      default: {
        return status;
      }
    }
  };

  return (
    <PageContainer>
      <Typography component="h1" gutterBottom variant="h4">
        Rezervasyon Detayı
      </Typography>

      <Card style={{ marginTop: "24px" }}>
        <CardContent>
          <div
            style={{
              alignItems: "center",
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "24px",
            }}
          >
            <Typography component="h2" variant="h5">
              {booking.flightNumber}
            </Typography>
            <Chip
              color={getStatusColor(booking.status)}
              label={getStatusLabel(booking.status)}
            />
          </div>

          <div
            style={{
              display: "grid",
              gap: "24px",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            }}
          >
            <div>
              <Typography color="textSecondary" gutterBottom variant="body2">
                Kalkış
              </Typography>
              <Typography variant="h6">{booking.origin}</Typography>
              <Typography color="textSecondary" variant="body2">
                {booking.departureTime}
              </Typography>
            </div>

            <div>
              <Typography color="textSecondary" gutterBottom variant="body2">
                Varış
              </Typography>
              <Typography variant="h6">{booking.destination}</Typography>
              <Typography color="textSecondary" variant="body2">
                {booking.arrivalTime}
              </Typography>
            </div>

            <div>
              <Typography color="textSecondary" gutterBottom variant="body2">
                Tarih
              </Typography>
              <Typography variant="body1">{booking.date}</Typography>
            </div>

            <div>
              <Typography color="textSecondary" gutterBottom variant="body2">
                Süre
              </Typography>
              <Typography variant="body1">{booking.duration}</Typography>
            </div>

            {booking.passengerName ? (
              <div>
                <Typography color="textSecondary" gutterBottom variant="body2">
                  Yolcu Adı
                </Typography>
                <Typography variant="body1">{booking.passengerName}</Typography>
              </div>
            ) : null}

            {booking.seatNumber ? (
              <div>
                <Typography color="textSecondary" gutterBottom variant="body2">
                  Koltuk Numarası
                </Typography>
                <Typography variant="body1">{booking.seatNumber}</Typography>
              </div>
            ) : null}

            <div>
              <Typography color="textSecondary" gutterBottom variant="body2">
                Fiyat
              </Typography>
              <Typography variant="h6">
                {booking.price} {booking.currency}
              </Typography>
            </div>
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  );
};
