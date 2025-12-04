import type { ComponentType, ReactNode } from "react";

import {
  Button,
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
} from "@pegasus/design-system";

import type { Booking } from "../../models/Booking";

type BookingCardProps = Booking & {
  LinkComponent?: ComponentType<{ href: string; children: ReactNode }>;
};

export const BookingCard = ({
  id,
  flightNumber,
  origin,
  destination,
  date,
  status,
  LinkComponent,
}: BookingCardProps) => {
  const getStatusColor = (): "success" | "warning" | "error" | "default" => {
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

  const getStatusLabel = (): string => {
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
            label={getStatusLabel()}
            color={getStatusColor()}
            size="small"
          />
        </Box>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Tarih: {date}
        </Typography>
        {LinkComponent ? (
          <Button
            variant="outlined"
            size="small"
            component={LinkComponent}
            href={`/booking/${id}`}
          >
            Detayları Gör
          </Button>
        ) : (
          <Button
            variant="outlined"
            size="small"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.location.href = `/booking/${id}`;
              }
            }}
          >
            Detayları Gör
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
