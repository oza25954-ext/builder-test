import { render, screen } from "@testing-library/react";
import { type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { Header } from "./Header";

import "@testing-library/jest-dom/vitest";

// Mock @/i18n/routing
vi.mock("@/i18n/routing", () => ({
  usePathname: () => "/",
  useRouter: () => ({
    prefetch: vi.fn(),
    push: vi.fn(),
    refresh: vi.fn(),
    replace: vi.fn(),
  }),
}));

// Mock useRouter
vi.mock("next/navigation", () => ({
  permanentRedirect: vi.fn(),
  redirect: vi.fn(),
  usePathname: () => "/",
  useRouter: () => ({
    prefetch: vi.fn(),
    push: vi.fn(),
    refresh: vi.fn(),
    replace: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    const { src, alt, ...rest } = props;
    return <img alt={alt} data-testid="next-image" src={src} {...rest} />;
  },
}));

vi.mock("next-intl", () => ({
  NextIntlClientProvider: ({ children }: { children: ReactNode }) => children,
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

vi.mock("next-intl/navigation", () => ({
  createNavigation: () => ({
    getPathname: () => "/",
    Link: ({ children }: { children: ReactNode }) => children,
    redirect: vi.fn(),
    usePathname: () => "/",
    useRouter: () => ({
      prefetch: vi.fn(),
      push: vi.fn(),
      refresh: vi.fn(),
      replace: vi.fn(),
    }),
  }),
  usePathname: () => "/",
  useRouter: () => ({
    prefetch: vi.fn(),
    push: vi.fn(),
    refresh: vi.fn(),
    replace: vi.fn(),
  }),
}));

vi.mock("@pegasus/domain-profile", () => ({
  useProfile: () => ({
    loading: false,
    profile: {
      totalPoints: 1000,
      name: "Test",
      surname: "User",
    },
    error: null,
    refetch: vi.fn(),
  }),
}));

describe("Header", () => {
  it("renders header with logo", () => {
    render(<Header />);
    expect(screen.getByAltText("Pegasus Airlines")).toBeInTheDocument();
  });
});
