import * as matchers from "@testing-library/jest-dom/matchers";
import React from "react";
import { expect, vi } from "vitest";

expect.extend(matchers);

// Note: cleanup is performed automatically by Vitest, no manual cleanup needed

// Mock Next.js router
vi.mock("next/router", () => ({
  useRouter: () => ({
    asPath: "/",
    back: vi.fn(),
    beforePopState: vi.fn(),
    events: {
      emit: vi.fn(),
      off: vi.fn(),
      on: vi.fn(),
    },
    isLocaleDomain: false,
    isPreview: false,
    isReady: true,
    pathname: "/",
    prefetch: vi.fn(),
    push: vi.fn(),
    query: {},
    reload: vi.fn(),
    replace: vi.fn(),
    route: "/",
  }),
}));

// Mock Next.js navigation (App Router)
vi.mock("next/navigation", () => ({
  useParams: () => ({}),
  usePathname: () => "/",
  useRouter: () => ({
    back: vi.fn(),
    forward: vi.fn(),
    prefetch: vi.fn(),
    push: vi.fn(),
    refresh: vi.fn(),
    replace: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
}));

// Mock Next.js Image component
vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // This is a test mock, img element is acceptable here
    return React.createElement("img", props);
  },
}));

// Mock window.matchMedia
Object.defineProperty(globalThis, "matchMedia", {
  value: vi.fn().mockImplementation((query) => ({
    addEventListener: vi.fn(),
    addListener: vi.fn(),
    dispatchEvent: vi.fn(),
    matches: false,
    media: query,
    onchange: null,
    removeEventListener: vi.fn(),
    removeListener: vi.fn(),
  })),
  writable: true,
});
