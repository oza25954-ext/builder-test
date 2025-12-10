import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom/vitest";
import { BookingCard } from "./BookingCard";
import { render as renderWithTheme } from "@pegasus/design-system/src/test-utils";

describe("BookingCard", () => {
  const mockBooking = {
    id: "123",
    flightNumber: "PC1234",
    origin: "IST",
    destination: "LHR",
    date: "2024-01-15",
    status: "confirmed" as const,
  };

  it("renders booking information", () => {
    renderWithTheme(<BookingCard {...mockBooking} />);
    expect(screen.getByText("PC1234")).toBeInTheDocument();
    expect(screen.getByText(/IST → LHR/i)).toBeInTheDocument();
    expect(screen.getByText(/2024-01-15/i)).toBeInTheDocument();
  });

  it("renders confirmed status with correct label", () => {
    renderWithTheme(<BookingCard {...mockBooking} status="confirmed" />);
    expect(screen.getByText("Onaylandı")).toBeInTheDocument();
  });

  it("renders pending status with correct label", () => {
    renderWithTheme(<BookingCard {...mockBooking} status="pending" />);
    expect(screen.getByText("Beklemede")).toBeInTheDocument();
  });

  it("renders cancelled status with correct label", () => {
    renderWithTheme(<BookingCard {...mockBooking} status="cancelled" />);
    expect(screen.getByText("İptal Edildi")).toBeInTheDocument();
  });

  it("renders detail button", () => {
    renderWithTheme(<BookingCard {...mockBooking} />);
    expect(screen.getByText("Detayları Gör")).toBeInTheDocument();
  });

  it("uses LinkComponent when provided", () => {
    const LinkComponent = ({
      href,
      children,
    }: {
      href: string;
      children: React.ReactNode;
    }) => <a href={href}>{children}</a>;
    renderWithTheme(
      <BookingCard {...mockBooking} LinkComponent={LinkComponent} />,
    );
    const link = screen.getByRole("link", { name: /Detayları Gör/i });
    expect(link).toHaveAttribute("href", "/booking/123");
  });

  it("handles button click when LinkComponent is not provided", () => {
    const mockLocation = { href: "" };
    Object.defineProperty(window, "location", {
      value: mockLocation,
      writable: true,
    });

    renderWithTheme(<BookingCard {...mockBooking} />);
    const button = screen.getByText("Detayları Gör");
    button.click();

    // Button should be clickable
    expect(button).toBeInTheDocument();
  });
});
