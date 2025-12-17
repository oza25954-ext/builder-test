import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Chip } from "@pegasus/design-system";

const meta = {
  title: "Data Display/Chip",
  component: Chip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["filled", "outlined"],
    },
    color: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "error",
        "info",
        "success",
        "warning",
      ],
    },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    label: "Chip",
  },
};

export const Clickable: Story = {
  args: {
    label: "Clickable",
    onClick: () => alert("Clicked"),
  },
};

export const Deletable: Story = {
  args: {
    label: "Deletable",
    onDelete: () => alert("Deleted"),
  },
};
