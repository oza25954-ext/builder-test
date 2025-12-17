import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Toolbar, Typography, Button, AppBar } from "@pegasus/design-system";

const meta = {
  title: "Surfaces/Toolbar",
  component: Toolbar,
  tags: ["autodocs"],
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <AppBar position="static">
      <Toolbar {...args}>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Title
        </Typography>
        <Button color="inherit">Action</Button>
      </Toolbar>
    </AppBar>
  ),
};
