import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Divider, Box, Typography } from "@pegasus/design-system";

const meta: Meta<typeof Divider> = {
  title: "Data Display/Divider",
  component: Divider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["fullWidth", "inset", "middle"],
    },
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    flexItem: {
      control: "boolean",
    },
    textAlign: {
      control: "select",
      options: ["center", "left", "right"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
  render: (args) => (
    <Box sx={{ width: "300px", bgcolor: "background.paper", p: 2 }}>
      <Typography variant="body1">Top Section</Typography>
      <Divider {...args} sx={{ my: 2 }} />
      <Typography variant="body1">Bottom Section</Typography>
    </Box>
  ),
};

export const WithText: Story = {
  args: {
    children: "CENTER",
  },
  render: (args) => (
    <Box sx={{ width: "300px" }}>
      <Divider {...args} />
    </Box>
  ),
};

export const Inset: Story = {
  render: (args) => (
    <Box sx={{ width: "300px", bgcolor: "background.paper" }}>
      <Typography sx={{ p: 2 }}>Item 1</Typography>
      <Divider variant="inset" {...args} />
      <Typography sx={{ p: 2 }}>Item 2</Typography>
    </Box>
  ),
};

export const Vertical: Story = {
  render: (args) => (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        width: "fit-content",
        border: (theme) => `1px solid ${theme.palette.divider}`,
        borderRadius: 1,
        bgcolor: "background.paper",
        color: "text.secondary",
        p: 1,
      }}
    >
      <Typography sx={{ px: 1 }}>Item 1</Typography>
      <Divider orientation="vertical" flexItem {...args} />
      <Typography sx={{ px: 1 }}>Item 2</Typography>
    </Box>
  ),
};
