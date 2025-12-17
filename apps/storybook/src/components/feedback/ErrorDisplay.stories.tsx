import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ErrorDisplay } from "@pegasus/design-system";
import { fn } from "@storybook/test";

const meta = {
  title: "Feedback/ErrorDisplay",
  component: ErrorDisplay,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    severity: {
      control: "select",
      options: ["error", "warning", "info"],
    },
  },
} satisfies Meta<typeof ErrorDisplay>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    error: "Bir hata oluştu.",
    title: "Hata",
  },
};

export const WithRetry: Story = {
  args: {
    error: "Bağlantı hatası.",
    onRetry: fn(),
  },
};
