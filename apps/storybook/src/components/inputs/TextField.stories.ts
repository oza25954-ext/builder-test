import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextField } from "@pegasus/design-system";

const meta = {
  title: "Inputs/TextField",
  component: TextField,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["outlined", "filled", "standard"],
    },
    disabled: { control: "boolean" },
    error: { control: "boolean" },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
  },
};

export const Outlined: Story = {
  args: {
    label: "Outlined",
    variant: "outlined",
  },
};

export const Filled: Story = {
  args: {
    label: "Filled",
    variant: "filled",
  },
};

export const Standard: Story = {
  args: {
    label: "Standard",
    variant: "standard",
  },
};

export const Error: Story = {
  args: {
    label: "Error",
    error: true,
    helperText: "Incorrect entry.",
  },
};
