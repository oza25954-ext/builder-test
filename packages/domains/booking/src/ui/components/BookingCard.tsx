import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@pegasus/design-system";
import { useAppDispatch } from "@pegasus/store";

import type { Booking } from "../../models/Booking";

import { bookingSlice } from "../../state";

type BookingCardProps = Booking;

export const BookingCard = ({
  date,
  destination,
  flightNumber,
  id,
  origin,
  status,
}: BookingCardProps) => {
  const appDispatch = useAppDispatch();

  return (
    <Card>
      <CardContent>
        <Box
          alignItems="flex-start"
          display="flex"
          justifyContent="space-between"
          mb={2}
        >
          <Box>
            <Typography component="h3" variant="h6">
              {flightNumber}
            </Typography>
            <Typography color="text.secondary" variant="body2">
              {origin} → {destination}
            </Typography>
          </Box>
          <Chip
            color={getStatusColor(status)}
            label={getStatusLabel(status)}
            size="small"
          />
        </Box>
        <Typography color="text.secondary" mb={2} variant="body2">
          Tarih: {date}
        </Typography>

        <Button
          onClick={() => {
            appDispatch(bookingSlice.actions.setSelectedBookingId(id));

            if (globalThis.window !== undefined) {
              globalThis.location.href = `/booking/${id}`;
            }
          }}
          size="small"
          variant="outlined"
        >
          Detayları Gör
        </Button>
      </CardContent>
    </Card>
  );
};

const getStatusColor = (
  status: string,
): "default" | "error" | "success" | "warning" => {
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

const getStatusLabel = (status: string): string => {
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
