import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Container } from "@pegasus/design-system";

const meta = {
  title: "Layout/Container",
  component: Container,
  tags: ["autodocs"],
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    maxWidth: "md",
    children: (
      <div style={{ backgroundColor: "#f0f0f0", padding: "20px" }}>
        Container Content
      </div>
    ),
  },
  argTypes: {
    maxWidth: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", false],
    },
  },
};
