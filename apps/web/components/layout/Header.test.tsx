import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "./Header";

// Mock useRouter
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => "/",
}));

describe("Header", () => {
  it("renders header with logo", () => {
    render(<Header />);
    expect(screen.getByAltText("Pegasus Airlines")).toBeInTheDocument();
  });
});
