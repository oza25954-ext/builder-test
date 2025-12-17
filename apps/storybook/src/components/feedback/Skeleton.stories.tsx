import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Skeleton, Box } from "@pegasus/design-system";

const meta: Meta<typeof Skeleton> = {
  title: "Feedback/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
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

export const Example: Story = {
  render: () => (
    <Box sx={{ width: 300 }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box sx={{ margin: 1 }}>
          <Skeleton variant="circular" width={40} height={40} />
        </Box>
        <Box sx={{ width: "100%" }}>
          <Skeleton width="100%" />
          <Skeleton width="60%" />
        </Box>
      </Box>
      <Skeleton variant="rectangular" width="100%" height={118} />
      <Box sx={{ pt: 0.5 }}>
        <Skeleton />
        <Skeleton width="60%" />
      </Box>
    </Box>
  ),
};
