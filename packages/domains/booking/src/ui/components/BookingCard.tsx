import {
  Button,
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
} from "@pegasus/design-system";

import type { Booking } from "../../models/Booking";
import { useAppDispatch } from "@pegasus/store";
import { bookingSlice } from "../../state";

type BookingCardProps = Booking;

export const BookingCard = ({
  id,
  flightNumber,
  origin,
  destination,
  date,
  status,
}: BookingCardProps) => {
  const appDispatch = useAppDispatch();

  return (
    <Card>
      <CardContent>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
          mb={2}
        >
          <Box>
            <Typography variant="h6" component="h3">
              {flightNumber}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {origin} → {destination}
            </Typography>
          </Box>
          <Chip
            label={getStatusLabel(status)}
            color={getStatusColor(status)}
            size="small"
          />
        </Box>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Tarih: {date}
        </Typography>

        <Button
          variant="outlined"
          size="small"
          onClick={() => {
            appDispatch(bookingSlice.actions.setSelectedBookingId(id));

            if (typeof window !== "undefined") {
              window.location.href = `/booking/${id}`;
            }
          }}
        >
          Detayları Gör
        </Button>
      </CardContent>
    </Card>
  );
};

const getStatusColor = (
  status: string,
): "success" | "warning" | "error" | "default" => {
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

const getStatusLabel = (status: string): string => {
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
