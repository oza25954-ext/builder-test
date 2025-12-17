import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CircularProgress, LinearProgress, Box } from "@pegasus/design-system";

const meta: Meta = {
  title: "Feedback/Progress",
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;

export const Circular: StoryObj<typeof CircularProgress> = {
  render: (args) => <CircularProgress {...args} />,
  args: {
    color: "primary",
  },
};

export const CircularDeterminate: StoryObj<typeof CircularProgress> = {
  render: (args) => <CircularProgress variant="determinate" {...args} />,
  args: {
    value: 75,
  },
};

export const Linear: StoryObj<typeof LinearProgress> = {
  render: (args) => (
    <Box sx={{ width: 300 }}>
      <LinearProgress {...args} />
    </Box>
  ),
  args: {
    color: "primary",
  },
};

export const LinearDeterminate: StoryObj<typeof LinearProgress> = {
  render: (args) => (
    <Box sx={{ width: 300 }}>
      <LinearProgress variant="determinate" {...args} />
    </Box>
  ),
  args: {
    value: 50,
  },
};

export const LinearBuffer: StoryObj<typeof LinearProgress> = {
  render: (args) => (
    <Box sx={{ width: 300 }}>
      <LinearProgress
        variant="buffer"
        value={args.value}
        valueBuffer={args.valueBuffer}
      />
    </Box>
  ),
  args: {
    value: 30,
    valueBuffer: 50,
  },
};
