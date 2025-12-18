import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Avatar } from "@pegasus/design-system";

const meta = {
  title: "Data Display/Avatar",
  component: Avatar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["circular", "rounded", "square"],
    },
    src: {
      control: "text",
    },
    alt: {
      control: "text",
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Image: Story = {
  args: {
    alt: "Remy Sharp",
    src: "https://mui.com/static/images/avatar/1.jpg",
  },
};

export const Letters: Story = {
  args: {
    children: "H",
    sx: { bgcolor: "deepOrange.500" },
  },
};
