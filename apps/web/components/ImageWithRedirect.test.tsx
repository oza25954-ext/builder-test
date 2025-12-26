/** @vitest-environment happy-dom */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ImageWithRedirect } from "./ImageWithRedirect";

import "@testing-library/jest-dom/vitest";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    prefetch: vi.fn(),
    refresh: vi.fn(),
    replace: vi.fn(),
  }),
}));

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    const { src, alt, ...rest } = props;
    return <img alt={alt} data-testid="next-image" src={src} {...rest} />;
  },
}));

describe("ImageWithRedirect", () => {
  it("renders the Pegasus logo", () => {
    render(<ImageWithRedirect />);
    const image = screen.getByAltText("Pegasus Airlines");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/logo-pegasus.svg");
  });

  it("redirects to home page when clicked", async () => {
    const user = userEvent.setup();
    render(<ImageWithRedirect />);

    const image = screen.getByAltText("Pegasus Airlines");
    await user.click(image);

    expect(mockPush).toHaveBeenCalledTimes(1);
    expect(mockPush).toHaveBeenCalledWith("/");
  });
});
