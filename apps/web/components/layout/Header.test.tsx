/** @vitest-environment happy-dom */
import * as matchers from "@testing-library/jest-dom/matchers";
import { render, screen } from "@testing-library/react";
import React, { type ImgHTMLAttributes, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { Header } from "./Header";

import "@testing-library/jest-dom/vitest";

expect.extend(matchers);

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
  default: (props: ImgHTMLAttributes<HTMLImageElement>) =>
    React.createElement("img", props),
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
  useGetProfileOverallQuery: () => ({
    data: {
      memberCardDetailResponse: {
        totalPoints: 1000,
      },
      memberProfileResponse: {
        member: {
          name: "Test",
          surname: "User",
        },
      },
    },
    isLoading: false,
  }),
}));

describe("Header", () => {
  it("renders header with logo", () => {
    render(<Header />);
    expect(screen.getByAltText("Pegasus Airlines")).toBeInTheDocument();
  });
});
