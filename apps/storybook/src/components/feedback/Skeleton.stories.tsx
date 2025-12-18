import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Skeleton } from "@pegasus/design-system";

const meta: Meta<typeof Skeleton> = {
  title: "Feedback/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["text", "circular", "rectangular", "rounded"],
    },
    animation: {
      control: "select",
      options: ["pulse", "wave", false],
    },
    width: {
      control: "text",
    },
    height: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Text: Story = {
  args: {
    variant: "text",
    width: 210,
  },
};

export const Circular: Story = {
  args: {
    variant: "circular",
    width: 40,
    height: 40,
  },
};

export const Rectangular: Story = {
  args: {
    variant: "rectangular",
    width: 210,
    height: 118,
  },
};

export const Rounded: Story = {
  args: {
    variant: "rounded",
    width: 210,
    height: 60,
  },
};

export const Wave: Story = {
  args: {
    animation: "wave",
    width: 210,
    height: 118,
  },
};
