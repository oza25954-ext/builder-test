import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Stack, Box, Divider } from "@pegasus/design-system";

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
      control: { type: "range", min: 0, max: 10, step: 1 },
    },
    alignItems: {
      control: "select",
      options: ["center", "flex-end", "flex-start", "baseline", "stretch"],
    },
    justifyContent: {
      control: "select",
      options: [
        "center",
        "flex-end",
        "flex-start",
        "space-around",
        "space-between",
        "space-evenly",
      ],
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
        <Box
          sx={{
            width: 100,
            height: 100,
            bgcolor: "primary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
          }}
        >
          Item 1
        </Box>
        <Box
          sx={{
            width: 100,
            height: 100,
            bgcolor: "secondary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
          }}
        >
          Item 2
        </Box>
        <Box
          sx={{
            width: 100,
            height: 100,
            bgcolor: "error.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
          }}
        >
          Item 3
        </Box>
      </>
    ),
  },
};

export const WithDivider: Story = {
  args: {
    spacing: 2,
    divider: <Divider orientation="vertical" flexItem />,
    direction: "row",
    children: (
      <>
        <Box>Item 1</Box>
        <Box>Item 2</Box>
        <Box>Item 3</Box>
      </>
    ),
  },
};
