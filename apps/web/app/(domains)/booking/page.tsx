"use client";

import Link from "next/link";

import { BookingScreen } from "@pegasus/domain-booking";

export default function BookingPage() {
  return <BookingScreen LinkComponent={Link} />;
}
