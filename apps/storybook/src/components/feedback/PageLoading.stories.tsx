import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PageLoading } from "@pegasus/design-system";

const meta = {
  title: "Feedback/PageLoading",
  component: PageLoading,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof PageLoading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    message: "Yükleniyor...",
  },
};

export const FullScreen: Story = {
  args: {
    fullScreen: true,
    message: "Yükleniyor...",
  },
};
