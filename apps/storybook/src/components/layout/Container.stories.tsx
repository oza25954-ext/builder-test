import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Container, Box } from "@pegasus/design-system";

const meta = {
  title: "Layout/Container",
  component: Container,
  tags: ["autodocs"],
  argTypes: {
    maxWidth: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", false],
    },
    fixed: {
      control: "boolean",
    },
    disableGutters: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    maxWidth: "md",
    children: (
      <Box sx={{ bgcolor: "#cfe8fc", height: "50vh", p: 2 }}>
        The container centers your content horizontally. the most basic layout
        element.
      </Box>
    ),
  },
};

export const Fixed: Story = {
  args: {
    fixed: true,
    children: (
      <Box sx={{ bgcolor: "#cfe8fc", height: "50vh", p: 2 }}>
        Fixed Container
      </Box>
    ),
  },
};
