import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CircularProgress, LinearProgress, Box } from "@pegasus/design-system";

const colors = [
  "primary",
  "secondary",
  "error",
  "info",
  "success",
  "warning",
] as const;

const meta: Meta = {
  title: "Feedback/Progress",
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: "select",
      options: colors,
    },
    variant: {
      control: "select",
      options: ["determinate", "indeterminate", "buffer", "query"],
    },
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
    },
  },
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
        color={args.color}
      />
    </Box>
  ),
  args: {
    value: 30,
    valueBuffer: 50,
    color: "primary",
  },
  argTypes: {
    valueBuffer: {
      control: { type: "range", min: 0, max: 100, step: 1 },
    },
  },
};
