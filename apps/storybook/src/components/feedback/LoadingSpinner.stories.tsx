import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoadingSpinner } from "@pegasus/design-system";

const meta = {
  title: "Feedback/LoadingSpinner",
  component: LoadingSpinner,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "secondary", "error", "info", "success", "warning"],
    },
    size: {
      control: "number",
    },
  },
} satisfies Meta<typeof LoadingSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    color: "primary",
    size: 40,
  },
};
