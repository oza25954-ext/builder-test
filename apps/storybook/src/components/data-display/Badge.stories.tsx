import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "@pegasus/design-system";

const meta: Meta<typeof Badge> = {
  title: "Data Display/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    badgeContent: 4,
    color: "primary",
    children: <div>Icon</div>,
  },
};

export const Dot: Story = {
  args: {
    variant: "dot",
    color: "primary",
    children: <div>Icon</div>,
  },
};

export const MaxValue: Story = {
  args: {
    badgeContent: 100,
    max: 99,
    color: "secondary",
    children: <div>Icon</div>,
  },
};
