import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { UserMenu } from "./index";

import "@testing-library/jest-dom/vitest";

const mockPush = vi.fn();
const mockRefresh = vi.fn();
const mockPathname = vi.fn(() => "/profile");

const mockProfileData = {
  name: "John",
  surname: "Doe",
  totalPoints: 5000,
};

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname(),
  useRouter: () => ({
    push: mockPush,
    prefetch: vi.fn(),
    refresh: mockRefresh,
    replace: vi.fn(),
  }),
}));

vi.mock("next-intl", () => ({
  useTranslations: (namespace: string) => (key: string) => {
    if (namespace === "profile") {
      const translations: Record<string, string> = {
        "points.status.title": "Points",
        "layout.menu.travel": "Travel",
        "layout.menu.campaigns": "Campaigns",
        "layout.menu.settings": "Settings",
      };
      return translations[key] || key;
    }
    if (namespace === "common") {
      return key === "header.logout" ? "Logout" : key;
    }
    return key;
  },
}));

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    const { src, alt, height, width, ...rest } = props;
    return (
      <img
        alt={alt}
        data-testid="next-image"
        height={height}
        src={src}
        width={width}
        {...rest}
      />
    );
  },
}));

const mockUseProfile = vi.fn();

vi.mock("@pegasus/domain-profile", () => ({
  PROFILE_PATHS: {
    CAMPAIGNS: "/profile/campaigns",
    MEMBERSHIP: "/profile/membership",
    POINTS: "/profile/points",
    TRAVEL: "/profile/travel",
  },
  useProfile: () => mockUseProfile(),
}));

describe("UserMenu", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPathname.mockReturnValue("/profile");
  });

  it("shows loading state when profile is loading", () => {
    mockUseProfile.mockReturnValue({
      loading: true,
      profile: null,
      error: null,
      refetch: vi.fn(),
    });

    render(<UserMenu />);
    // Check for skeleton loading state
    const container = screen.getByRole("button", { hidden: true });
    expect(container).toBeInTheDocument();
  });

  it("displays user name and points when profile is loaded", async () => {
    mockUseProfile.mockReturnValue({
      loading: false,
      profile: mockProfileData,
      error: null,
      refetch: vi.fn(),
    });

    render(<UserMenu />);

    await waitFor(() => {
      expect(screen.getByText("John Doe")).toBeInTheDocument();
      expect(screen.getByText("5000 BolPoints")).toBeInTheDocument();
    });
  });

  it("opens menu when button is clicked", async () => {
    const user = userEvent.setup();
    mockUseProfile.mockReturnValue({
      loading: false,
      profile: mockProfileData,
      error: null,
      refetch: vi.fn(),
    });

    render(<UserMenu />);

    await waitFor(() => {
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    const button = screen.getByRole("button", { name: /john doe/i });
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText("Points")).toBeInTheDocument();
    });
  });

  it("navigates to correct path when menu item is clicked", async () => {
    const user = userEvent.setup();
    mockUseProfile.mockReturnValue({
      loading: false,
      profile: mockProfileData,
      error: null,
      refetch: vi.fn(),
    });

    render(<UserMenu />);

    await waitFor(() => {
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    const button = screen.getByRole("button", { name: /john doe/i });
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText("Points")).toBeInTheDocument();
    });

    const pointsItem = screen.getByText("Points");
    await user.click(pointsItem);

    expect(mockPush).toHaveBeenCalledWith("/profile/points");
  });

  it("shows fallback values when profile data is missing", async () => {
    mockUseProfile.mockReturnValue({
      loading: false,
      profile: null,
      error: null,
      refetch: vi.fn(),
    });

    render(<UserMenu />);

    await waitFor(() => {
      expect(screen.getByText("---")).toBeInTheDocument();
      expect(screen.getByText("0 BolPoints")).toBeInTheDocument();
    });
  });

  it("highlights active menu item when pathname matches", async () => {
    const user = userEvent.setup();
    mockPathname.mockReturnValue("/profile/points");
    mockUseProfile.mockReturnValue({
      loading: false,
      profile: mockProfileData,
      error: null,
      refetch: vi.fn(),
    });

    render(<UserMenu />);

    await waitFor(() => {
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    const button = screen.getByRole("button", { name: /john doe/i });
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText("Points")).toBeInTheDocument();
    });

    // The Points menu item should be active (have active prop)
    // Verify active styling is applied (fontWeight: 700 for active items)
    const pointsText = screen.getByText("Points");
    expect(pointsText).toHaveStyle({ fontWeight: "700" });
  });

  it("closes menu when logout button is clicked", async () => {
    const user = userEvent.setup();
    mockUseProfile.mockReturnValue({
      loading: false,
      profile: mockProfileData,
      error: null,
      refetch: vi.fn(),
    });

    render(<UserMenu />);

    await waitFor(() => {
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    const button = screen.getByRole("button", { name: /john doe/i });
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText("Logout")).toBeInTheDocument();
    });

    const logoutButton = screen.getByText("Logout");
    await user.click(logoutButton);

    // Menu should close
    await waitFor(() => {
      expect(screen.queryByText("Points")).not.toBeInTheDocument();
    });
  });

  it("handles all menu items navigation", async () => {
    const user = userEvent.setup();
    mockUseProfile.mockReturnValue({
      loading: false,
      profile: mockProfileData,
      error: null,
      refetch: vi.fn(),
    });

    render(<UserMenu />);

    await waitFor(() => {
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    const button = screen.getByRole("button", { name: /john doe/i });
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText("Points")).toBeInTheDocument();
    });

    // Test Travel navigation
    const travelItem = screen.getByText("Travel");
    await user.click(travelItem);
    expect(mockPush).toHaveBeenCalledWith("/profile/travel");

    // Re-open menu
    await user.click(button);
    await waitFor(() => {
      expect(screen.getByText("Campaigns")).toBeInTheDocument();
    });

    // Test Campaigns navigation
    const campaignsItem = screen.getByText("Campaigns");
    await user.click(campaignsItem);
    expect(mockPush).toHaveBeenCalledWith("/profile/campaigns");

    // Re-open menu
    await user.click(button);
    await waitFor(() => {
      expect(screen.getByText("Settings")).toBeInTheDocument();
    });

    // Test Settings navigation
    const settingsItem = screen.getByText("Settings");
    await user.click(settingsItem);
    expect(mockPush).toHaveBeenCalledWith("/profile/membership");
  });

  it("renders ArrowDownIcon correctly", () => {
    render(<ArrowDownIcon />);
    expect(screen.getByTestId("arrow-down-icon")).toBeInTheDocument();
  });

  it("renders PersonIcon with and without color", () => {
    const { rerender } = render(<PersonIcon />);
    expect(screen.getByTestId("person-icon-circle")).toHaveAttribute("stroke");

    rerender(<PersonIcon color="red" />);
    expect(screen.getByTestId("person-icon-circle")).toHaveAttribute(
      "stroke",
      "red",
    );
  });

  it("renders ArrowUpIcon with and without color", () => {
    const { rerender } = render(<ArrowUpIcon />);
    expect(screen.getByTestId("arrow-up-icon-path")).toHaveAttribute(
      "stroke",
      "white",
    );

    rerender(<ArrowUpIcon color="blue" />);
    expect(screen.getByTestId("arrow-up-icon-path")).toHaveAttribute(
      "stroke",
      "blue",
    );
  });
});

import { ArrowDownIcon, ArrowUpIcon, PersonIcon } from "./UserMenu.styled";
