import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Link } from "@pegasus/design-system";

const meta = {
  title: "Navigation/Link",
  component: Link,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    href: "#",
    children: "Link",
  },
};

export const UnderlineNone: Story = {
  args: {
    href: "#",
    underline: "none",
    children: "No Underline",
  },
};
