import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom/vitest";
import { BookingCard } from "./BookingCard";
import { render as renderWithTheme } from "@pegasus/design-system/src/test-utils";
import { Provider } from "react-redux";
import { createAppStore } from "@pegasus/store";

describe("BookingCard", () => {
  const mockBooking = {
    id: "123",
    flightNumber: "PC1234",
    origin: "IST",
    destination: "LHR",
    date: "2024-01-15",
    status: "confirmed" as const,
  };

  const store = createAppStore();

  const renderWithProviders = (ui: React.ReactElement) => {
    return renderWithTheme(<Provider store={store}>{ui}</Provider>);
  };

  it("renders booking information", () => {
    renderWithProviders(<BookingCard {...mockBooking} />);
    expect(screen.getByText("PC1234")).toBeInTheDocument();
    expect(screen.getByText(/IST → LHR/i)).toBeInTheDocument();
    expect(screen.getByText(/2024-01-15/i)).toBeInTheDocument();
  });

  it("renders confirmed status with correct label", () => {
    renderWithProviders(<BookingCard {...mockBooking} status="confirmed" />);
    expect(screen.getByText("Onaylandı")).toBeInTheDocument();
  });

  it("renders pending status with correct label", () => {
    renderWithProviders(<BookingCard {...mockBooking} status="pending" />);
    expect(screen.getByText("Beklemede")).toBeInTheDocument();
  });

  it("renders cancelled status with correct label", () => {
    renderWithProviders(<BookingCard {...mockBooking} status="cancelled" />);
    expect(screen.getByText("İptal Edildi")).toBeInTheDocument();
  });

  it("renders detail button", () => {
    renderWithProviders(<BookingCard {...mockBooking} />);
    expect(screen.getByText("Detayları Gör")).toBeInTheDocument();
  });
});
