import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Grid, Box } from "@pegasus/design-system";

const meta = {
  title: "Layout/Grid",
  component: Grid,
  tags: ["autodocs"],
  argTypes: {
    container: {
      control: "boolean",
    },
    spacing: {
      control: { type: "range", min: 0, max: 10, step: 1 },
    },
    direction: {
      control: "select",
      options: ["row", "row-reverse", "column", "column-reverse"],
    },
    wrap: {
      control: "select",
      options: ["nowrap", "wrap-reverse", "wrap"],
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
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    container: true,
    spacing: 2,
  },
  render: (args) => (
    <Box sx={{ flexGrow: 1, width: "100%", maxWidth: 800 }}>
      {/* Note: Grid 2 doesn't use item prop, just use Grid for items too */}
      <Grid {...args}>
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
