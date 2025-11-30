"use client";

import { Button } from "@pegasus/design-system";
import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import Link from "next/link";
import type { Booking } from "../types/booking.types";

type BookingCardProps = Booking;

export const BookingCard = ({
  id,
  flightNumber,
  origin,
  destination,
  date,
  status,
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
        <Button
          variant="outlined"
          size="small"
          component={Link}
          href={`/booking/${id}`}
        >
          Detayları Gör
        </Button>
      </CardContent>
    </Card>
  );
};
