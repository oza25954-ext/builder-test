import type { UserProfile } from "../../models/UserProfile";

/** @vitest-environment happy-dom */
import * as matchers from "@testing-library/jest-dom/matchers";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { render as renderWithTheme } from "@pegasus/design-system/src/test-utils";

import { ProfileCard } from "./ProfileCard";

expect.extend(matchers);

describe("ProfileCard", () => {
  const mockProfile: UserProfile = {
    email: "john.doe@example.com",
    firstName: "John",
    id: "1",
    lastName: "Doe",
    phone: "+90 555 123 4567",
  };

  it("renders profile information", () => {
    renderWithTheme(<ProfileCard profile={mockProfile} />);
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("john.doe@example.com")).toBeInTheDocument();
    expect(screen.getByText("+90 555 123 4567")).toBeInTheDocument();
  });

  it("renders avatar with initials when avatar is not provided", () => {
    renderWithTheme(<ProfileCard profile={mockProfile} />);
    const avatar = screen.getByText("JD");
    expect(avatar).toBeInTheDocument();
  });

  it("renders avatar with image when avatar is provided", () => {
    const profileWithAvatar = {
      ...mockProfile,
      avatar: "https://example.com/avatar.jpg",
    };
    renderWithTheme(<ProfileCard profile={profileWithAvatar} />);
    // Avatar component renders an img element when src is provided
    const avatar = screen.getByRole("img", { hidden: true });
    expect(avatar).toHaveAttribute("src", "https://example.com/avatar.jpg");
  });

  it("renders profile without phone number", () => {
    const profileWithoutPhone: UserProfile = {
      ...mockProfile,
      phone: undefined,
    };
    renderWithTheme(<ProfileCard profile={profileWithoutPhone} />);
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("john.doe@example.com")).toBeInTheDocument();
    expect(screen.queryByText(/\+90 555/i)).not.toBeInTheDocument();
  });

  it("displays correct initials from first and last name", () => {
    const profile: UserProfile = {
      ...mockProfile,
      firstName: "Jane",
      lastName: "Smith",
    };
    renderWithTheme(<ProfileCard profile={profile} />);
    expect(screen.getByText("JS")).toBeInTheDocument();
  });
});
