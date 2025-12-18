import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "@pegasus/design-system";

const meta: Meta<typeof Badge> = {
  title: "Data Display/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "error",
        "info",
        "success",
        "warning",
      ],
    },
    variant: {
      control: "select",
      options: ["standard", "dot"],
    },
    overlap: {
      control: "select",
      options: ["circular", "rectangular"],
    },
    anchorOrigin: {
      control: "object",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    badgeContent: 4,
    color: "primary",
    children: (
      <div style={{ width: 40, height: 40, backgroundColor: "#ccc" }} />
    ),
  },
};

export const Dot: Story = {
  args: {
    variant: "dot",
    color: "primary",
    children: (
      <div style={{ width: 40, height: 40, backgroundColor: "#ccc" }} />
    ),
  },
};

export const MaxValue: Story = {
  args: {
    badgeContent: 100,
    max: 99,
    color: "secondary",
    children: (
      <div style={{ width: 40, height: 40, backgroundColor: "#ccc" }} />
    ),
  },
};
