import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Divider, Box, Typography } from "@pegasus/design-system";

const meta: Meta<typeof Divider> = {
  title: "Data Display/Divider",
  component: Divider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
  render: (args) => (
    <Box sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
      <Box sx={{ my: 3, mx: 2 }}>
        <Typography variant="h4" gutterBottom>
          Title
        </Typography>
        <Typography color="text.secondary" variant="body2">
          Pinstriped cornflower blue cotton blouse takes you on a walk to the
          park or just down the hall.
        </Typography>
      </Box>
      <Divider variant="middle" {...args} />
      <Box sx={{ m: 2 }}>
        <Typography gutterBottom variant="body1">
          Select type
        </Typography>
      </Box>
    </Box>
  ),
};

export const Inset: Story = {
  render: (args) => (
    <Box sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
      <Typography sx={{ p: 2 }}>Item 1</Typography>
      <Divider variant="inset" component="li" {...args} />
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
        "& svg": {
          m: 1.5,
        },
        "& hr": {
          mx: 0.5,
        },
      }}
    >
      <Typography sx={{ p: 1 }}>Item 1</Typography>
      <Divider orientation="vertical" flexItem {...args} />
      <Typography sx={{ p: 1 }}>Item 2</Typography>
    </Box>
  ),
};
