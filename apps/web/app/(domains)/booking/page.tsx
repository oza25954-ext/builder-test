"use client";

import Link from "next/link";

import { BookingScreen } from "@pegasus/domain-booking";

const BookingPage = () => {
  return <BookingScreen LinkComponent={Link} />;
};

export default BookingPage;
