import { useState } from "react";

import {
  PageContainer,
  Button,
  Card,
  CardContent,
  Typography,
  Chip,
} from "@pegasus/design-system";

import { useCancelBookingMutation } from "../../api/bookingApi";
import { useBookingDetail } from "../hooks/useBookingDetail";

type BookingDetailScreenProps = {
  id: string;
  onNavigate?: (path: string) => void;
};

export const BookingDetailScreen = ({
  id,
  onNavigate,
}: BookingDetailScreenProps) => {
  const { booking, loading, error } = useBookingDetail(id);
  const [cancelBooking, { isLoading: isCancelling }] =
    useCancelBookingMutation();
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const handleCancel = async () => {
    if (!showCancelConfirm) {
      setShowCancelConfirm(true);
      return;
    }

    try {
      await cancelBooking(id).unwrap();
      if (onNavigate) {
        onNavigate("/booking");
      } else if (typeof window !== "undefined") {
        window.location.href = "/booking";
      }
    } catch (err) {
      console.error("Failed to cancel booking:", err);
      setShowCancelConfirm(false);
    }
  };

  if (loading) {
    return (
      <PageContainer>
        <Typography variant="h4" component="h1" gutterBottom>
          Rezervasyon Detayı
        </Typography>
        <p>Yükleniyor...</p>
      </PageContainer>
    );
  }

  if (error || !booking) {
    return (
      <PageContainer>
        <Typography variant="h4" component="h1" gutterBottom>
          Rezervasyon Detayı
        </Typography>
        <p style={{ color: "error" }}>
          Hata: {error || "Rezervasyon bulunamadı"}
        </p>
      </PageContainer>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "success";
      case "pending":
        return "warning";
      case "cancelled":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Onaylandı";
      case "pending":
        return "Beklemede";
      case "cancelled":
        return "İptal Edildi";
      default:
        return status;
    }
  };

  return (
    <PageContainer>
      <Typography variant="h4" component="h1" gutterBottom>
        Rezervasyon Detayı
      </Typography>

      <Card style={{ marginTop: "24px" }}>
        <CardContent>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "24px",
            }}
          >
            <Typography variant="h5" component="h2">
              {booking.flightNumber}
            </Typography>
            <Chip
              label={getStatusLabel(booking.status)}
              color={getStatusColor(booking.status)}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "24px",
            }}
          >
            <div>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Kalkış
              </Typography>
              <Typography variant="h6">{booking.origin}</Typography>
              <Typography variant="body2" color="textSecondary">
                {booking.departureTime}
              </Typography>
            </div>

            <div>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Varış
              </Typography>
              <Typography variant="h6">{booking.destination}</Typography>
              <Typography variant="body2" color="textSecondary">
                {booking.arrivalTime}
              </Typography>
            </div>

            <div>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Tarih
              </Typography>
              <Typography variant="body1">{booking.date}</Typography>
            </div>

            <div>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Süre
              </Typography>
              <Typography variant="body1">{booking.duration}</Typography>
            </div>

            {booking.passengerName && (
              <div>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Yolcu Adı
                </Typography>
                <Typography variant="body1">{booking.passengerName}</Typography>
              </div>
            )}

            {booking.seatNumber && (
              <div>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Koltuk Numarası
                </Typography>
                <Typography variant="body1">{booking.seatNumber}</Typography>
              </div>
            )}

            <div>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Fiyat
              </Typography>
              <Typography variant="h6">
                {booking.price} {booking.currency}
              </Typography>
            </div>
          </div>
        </CardContent>
      </Card>

      <div style={{ marginTop: "24px", display: "flex", gap: "16px" }}>
        <Button variant="contained" color="primary">
          Bilet İndir
        </Button>
        {booking.status !== "cancelled" && (
          <Button
            variant="outlined"
            color={showCancelConfirm ? "error" : "secondary"}
            onClick={handleCancel}
            disabled={isCancelling}
          >
            {showCancelConfirm ? "İptali Onayla" : "İptal Et"}
          </Button>
        )}
        {showCancelConfirm && (
          <Button
            variant="text"
            onClick={() => setShowCancelConfirm(false)}
            disabled={isCancelling}
          >
            Vazgeç
          </Button>
        )}
      </div>
    </PageContainer>
  );
};
