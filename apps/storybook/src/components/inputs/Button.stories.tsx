import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { Button } from "@pegasus/design-system";

const variants = ["contained", "outlined", "text"] as const;
const colors = [
  "primary",
  "secondary",
  "error",
  "success",
  "info",
  "warning",
] as const;
const sizes = ["small", "medium", "large"] as const;

const meta = {
  title: "Inputs/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: variants,
    },
    size: {
      control: "select",
      options: sizes,
    },
    color: {
      control: "select",
      options: colors,
    },
    fullWidth: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    children: {
      control: "text",
    },
  },
  args: {
    onClick: fn(),
    children: "Button",
    variant: "contained",
    size: "medium",
    color: "primary",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        {variants.map((variant) => (
          <Button key={variant} {...args} variant={variant}>
            {variant.toUpperCase()}
          </Button>
        ))}
      </div>
      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        {colors.map((color) => (
          <Button key={color} {...args} color={color}>
            {color.toUpperCase()}
          </Button>
        ))}
      </div>
      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        {sizes.map((size) => (
          <Button key={size} {...args} size={size}>
            {size.toUpperCase()}
          </Button>
        ))}
      </div>
    </div>
  ),
};

export const Contained: Story = {
  args: {
    variant: "contained",
    children: "Contained Button",
  },
};

export const Outlined: Story = {
  args: {
    variant: "outlined",
    children: "Outlined Button",
  },
};

export const Text: Story = {
  args: {
    variant: "text",
    children: "Text Button",
  },
};

export const Large: Story = {
  args: {
    size: "large",
    variant: "contained",
    children: "Large Button",
  },
};

export const Small: Story = {
  args: {
    size: "small",
    variant: "contained",
    children: "Small Button",
  },
};

export const FullWidth: Story = {
  args: {
    fullWidth: true,
    variant: "contained",
    children: "Full Width Button",
  },
  render: (args) => (
    <div style={{ width: "400px" }}>
      <Button {...args} />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    variant: "contained",
    children: "Disabled Button",
  },
};
