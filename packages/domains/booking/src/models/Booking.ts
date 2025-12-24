export type Booking = {
  date: string;
  destination: string;
  flightNumber: string;
  id: string;
  origin: string;
  passengerName?: string;
  seatNumber?: string;
  status: BookingStatus;
};

export type BookingDetail = {
  arrivalTime: string;
  currency: string;
  departureTime: string;
  duration: string;
  price: number;
} & Booking;

export type BookingStatus = "cancelled" | "confirmed" | "pending";
