import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Stack, Box } from "@pegasus/design-system";

const meta = {
  title: "Layout/Stack",
  component: Stack,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: "select",
      options: ["row", "row-reverse", "column", "column-reverse"],
    },
    spacing: {
      control: "number",
    },
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    spacing: 2,
    direction: "row",
    children: (
      <>
        <Box sx={{ width: 100, height: 100, bgcolor: "primary.main" }}>
          Item 1
        </Box>
        <Box sx={{ width: 100, height: 100, bgcolor: "secondary.main" }}>
          Item 2
        </Box>
        <Box sx={{ width: 100, height: 100, bgcolor: "error.main" }}>
          Item 3
        </Box>
      </>
    ),
  },
};
