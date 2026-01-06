import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it, vi } from "vitest";

import { AppLayout } from "./AppLayout";

import "@testing-library/jest-dom/vitest";

vi.mock("../Header", () => ({
  Header: () => <header data-testid="header">Header</header>,
}));

vi.mock("../Footer", () => ({
  Footer: () => <footer data-testid="footer">Footer</footer>,
}));

describe("AppLayout", () => {
  it("renders children correctly", () => {
    render(
      <AppLayout>
        <div data-testid="child-content">Test Content</div>
      </AppLayout>,
    );

    expect(screen.getByTestId("child-content")).toBeInTheDocument();
  });

  it("renders Header component", () => {
    render(
      <AppLayout>
        <div>Content</div>
      </AppLayout>,
    );
    expect(screen.getByTestId("header")).toBeInTheDocument();
  });

  it("renders Footer component", () => {
    render(
      <AppLayout>
        <div>Content</div>
      </AppLayout>,
    );
    expect(screen.getByTestId("footer")).toBeInTheDocument();
  });

  it("maintains correct layout structure with Header, MainContent, and Footer", () => {
    render(
      <AppLayout>
        <div>Content</div>
      </AppLayout>,
    );

    expect(screen.getByTestId("header")).toBeInTheDocument();
    expect(screen.getByTestId("footer")).toBeInTheDocument();
    expect(screen.getByText("Content")).toBeInTheDocument();
  });
});
