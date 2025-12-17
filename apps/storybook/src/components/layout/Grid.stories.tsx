import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Grid, Box } from "@pegasus/design-system";

const meta = {
  title: "Layout/Grid",
  component: Grid,
  tags: ["autodocs"],
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Box sx={{ flexGrow: 1 }}>
      <Grid spacing={2} {...args}>
        <Grid size={{ xs: 8 }}>
          <Box sx={{ bgcolor: "primary.main", color: "white", p: 2 }}>xs=8</Box>
        </Grid>
        <Grid size={{ xs: 4 }}>
          <Box sx={{ bgcolor: "secondary.main", color: "white", p: 2 }}>
            xs=4
          </Box>
        </Grid>
        <Grid size={{ xs: 4 }}>
          <Box sx={{ bgcolor: "secondary.main", color: "white", p: 2 }}>
            xs=4
          </Box>
        </Grid>
        <Grid size={{ xs: 8 }}>
          <Box sx={{ bgcolor: "primary.main", color: "white", p: 2 }}>xs=8</Box>
        </Grid>
      </Grid>
    </Box>
  ),
};
