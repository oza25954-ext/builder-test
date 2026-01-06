import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it, vi } from "vitest";

import { Footer } from "./Footer";

import "@testing-library/jest-dom/vitest";

vi.mock("next-intl", () => ({
  useTranslations: (namespace?: string) => (key: string) => {
    if (namespace === "common.footer") {
      const translations: Record<string, string> = {
        cookies: "Cookie Preferences",
        generalRules: "General Rules",
        privacy: "Privacy",
        compatibility: "Compatibility",
        contactUs: "Contact Us",
        copyright:
          "Pegasus Hava Taşımacılığı A.Ş. All Rights Reserved © 2005 - 2023",
        iataMember: "Pegasus is an IATA Member.",
      };
      return translations[key] || key;
    }
    return key;
  },
}));

vi.mock("next/image", () => ({
  default: (
    props: React.ImgHTMLAttributes<HTMLImageElement> & {
      fill?: boolean;
      sizes?: string;
    },
  ) => {
    const { src, alt, fill, sizes, style, ...rest } = props;
    const imageStyle = fill
      ? { position: "absolute" as const, inset: 0, ...style }
      : style;
    return (
      <img
        alt={alt}
        data-testid="next-image"
        src={src}
        style={imageStyle}
        {...(sizes ? { "data-sizes": sizes } : {})}
        {...rest}
      />
    );
  },
}));

describe("Footer", () => {
  it("renders footer with correct role", () => {
    render(<Footer />);

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("renders Pegasus logo", () => {
    render(<Footer />);

    const logo = screen.getByAltText("logo-pegasus");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/logo-pegasus.svg");
  });

  it("renders all footer links", () => {
    render(<Footer />);

    expect(
      screen.getByRole("link", { name: "Cookie Preferences" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "General Rules" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Privacy" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Compatibility" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Contact Us" }),
    ).toBeInTheDocument();
  });

  it("renders links with correct href attribute", () => {
    render(<Footer />);

    const links = screen.getAllByRole("link");
    links.forEach((link) => {
      expect(link).toHaveAttribute("href", "#");
    });
  });

  it("renders copyright text", () => {
    render(<Footer />);

    expect(
      screen.getByText(
        /Pegasus Hava Taşımacılığı A\.Ş\. All Rights Reserved © 2005 - 2023/i,
      ),
    ).toBeInTheDocument();
  });

  it("renders IATA logo", () => {
    render(<Footer />);

    const iataLogo = screen.getByAltText("IATA");
    expect(iataLogo).toBeInTheDocument();
    expect(iataLogo).toHaveAttribute("src", "/iata-logo.png");
  });

  it("renders IATA member text", () => {
    render(<Footer />);

    expect(screen.getByText("Pegasus is an IATA Member.")).toBeInTheDocument();
  });

  it("renders separators between link sections", () => {
    render(<Footer />);

    const separators = screen.getAllByText("|");
    expect(separators.length).toBeGreaterThan(0);
  });
});
