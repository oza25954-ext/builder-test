export type BookingStatus = "confirmed" | "pending" | "cancelled";

export type Booking = {
  id: string;
  flightNumber: string;
  origin: string;
  destination: string;
  date: string;
  status: BookingStatus;
  passengerName?: string;
  seatNumber?: string;
};

export type BookingDetail = Booking & {
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  currency: string;
};

