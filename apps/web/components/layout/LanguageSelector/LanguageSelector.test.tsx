import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LanguageSelector } from "./index";

import "@testing-library/jest-dom/vitest";

const { mockSetUserLocale, mockRefresh } = vi.hoisted(() => ({
  mockSetUserLocale: vi.fn(),
  mockRefresh: vi.fn(),
}));

vi.mock("@pegasus/i18n", async () => {
  const actual = await vi.importActual("@pegasus/i18n");
  return {
    ...actual,
    setUserLocale: mockSetUserLocale,
  };
});

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    prefetch: vi.fn(),
    refresh: mockRefresh,
    replace: vi.fn(),
  }),
}));

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: (namespace?: string) => (key: string) => {
    if (namespace === "common.header") {
      if (key === "languageSelection") {
        return "Select Language";
      }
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

describe("LanguageSelector", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders current locale", () => {
    render(<LanguageSelector />);
    expect(screen.getByText(/^en$/i)).toBeInTheDocument();
  });

  it("opens menu when clicked", async () => {
    const user = userEvent.setup();
    render(<LanguageSelector />);

    const button = screen.getByText(/^en$/i);
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText("Select Language")).toBeInTheDocument();
    });
  });

  it("closes menu when language is selected", async () => {
    const user = userEvent.setup();
    render(<LanguageSelector />);

    const button = screen.getByText(/^en$/i);
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText(/^tr$/i)).toBeInTheDocument();
    });

    const trOption = screen.getByText(/^tr$/i);
    await user.click(trOption);

    expect(mockSetUserLocale).toHaveBeenCalledWith("tr");
    await waitFor(() => {
      expect(screen.queryByText("Select Language")).not.toBeInTheDocument();
    });
  });

  it("shows flag for non-arabic locales", async () => {
    const user = userEvent.setup();
    render(<LanguageSelector />);

    const button = screen.getByText(/^en$/i);
    await user.click(button);

    await waitFor(() => {
      const trOption = screen.getByText(/^tr$/i);
      expect(trOption).toBeInTheDocument();
      // Check if flag image exists for TR
      const flagImages = screen.getAllByAltText("tr");
      expect(flagImages.length).toBeGreaterThan(0);
    });
  });

  it("does not show flag for arabic locale", async () => {
    const user = userEvent.setup();
    render(<LanguageSelector />);

    const button = screen.getByText(/^en$/i);
    await user.click(button);

    await waitFor(() => {
      const arOption = screen.getByText(/^ar$/i);
      expect(arOption).toBeInTheDocument();
      // AR should not have a flag
      const arFlags = screen.queryAllByAltText("ar");
      expect(arFlags.length).toBe(0);
    });
  });
});
