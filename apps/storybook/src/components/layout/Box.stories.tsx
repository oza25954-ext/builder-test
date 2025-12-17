import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Box } from "@pegasus/design-system";

const meta = {
  title: "Layout/Box",
  component: Box,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Box>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    sx: {
      width: 300,
      height: 300,
      backgroundColor: "primary.main",
      "&:hover": {
        backgroundColor: "primary.dark",
        opacity: [0.9, 0.8, 0.7],
      },
    },
    children: (
      <span style={{ color: "white", padding: 20, display: "block" }}>
        Box Content
      </span>
    ),
  },
};
