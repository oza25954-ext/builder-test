import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "./Header";

describe("Header", () => {
  it("renders header with logo", () => {
    render(<Header />);
    expect(screen.getByAltText("Pegasus Airlines")).toBeInTheDocument();
  });
});
