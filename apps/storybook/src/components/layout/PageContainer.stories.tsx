import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PageContainer } from "@pegasus/design-system";

const meta = {
  title: "Layout/PageContainer",
  component: PageContainer,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof PageContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <div style={{ backgroundColor: "#f0f0f0", padding: "20px" }}>
        Content inside PageContainer
      </div>
    ),
  },
};

export const FullHeight: Story = {
  args: {
    fullHeight: true,
    children: (
      <div
        style={{ backgroundColor: "#e0e0e0", height: "100%", padding: "20px" }}
      >
        Full Height Content
      </div>
    ),
  },
};
