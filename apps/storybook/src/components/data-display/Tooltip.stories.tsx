import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Tooltip, Button } from "@pegasus/design-system";

const meta: Meta<typeof Tooltip> = {
  title: "Data Display/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    placement: {
      control: "select",
      options: [
        "bottom-end",
        "bottom-start",
        "bottom",
        "left-end",
        "left-start",
        "left",
        "right-end",
        "right-start",
        "right",
        "top-end",
        "top-start",
        "top",
      ],
    },
    arrow: {
      control: "boolean",
    },
    open: {
      control: "boolean",
    },
    title: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  args: {
    title: "Delete",
    children: <Button variant="outlined">Hover me</Button>,
  },
};

export const Arrow: Story = {
  args: {
    title: "Arrow Tooltip",
    arrow: true,
    children: <Button variant="outlined">Arrow</Button>,
  },
};

export const Controlled: Story = {
  args: {
    title: "Always Open",
    open: true,
    children: <Button variant="outlined">Always Open</Button>,
  },
};
