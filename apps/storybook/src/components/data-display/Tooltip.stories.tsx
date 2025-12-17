import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Tooltip, Button, Box, Typography } from "@pegasus/design-system";

const meta: Meta<typeof Tooltip> = {
  title: "Data Display/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  args: {
    title: "Delete",
    children: <Button variant="outlined">Hover me</Button>,
  },
};

export const Positioned: Story = {
  render: () => (
    <Box sx={{ width: 500 }}>
      <Typography variant="h6" gutterBottom>
        Positioning
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 2,
          alignItems: "center",
          justifyItems: "center",
        }}
      >
        <Box></Box>
        <Tooltip title="Add" placement="top" arrow>
          <Button>Top</Button>
        </Tooltip>
        <Box></Box>
        <Tooltip title="Add" placement="left" arrow>
          <Button>Left</Button>
        </Tooltip>
        <Box></Box>
        <Tooltip title="Add" placement="right" arrow>
          <Button>Right</Button>
        </Tooltip>
        <Box></Box>
        <Tooltip title="Add" placement="bottom" arrow>
          <Button>Bottom</Button>
        </Tooltip>
        <Box></Box>
      </Box>
    </Box>
  ),
};

export const Arrow: Story = {
  args: {
    title: "Arrow Tooltip",
    arrow: true,
    children: <Button variant="outlined">Arrow</Button>,
  },
};
