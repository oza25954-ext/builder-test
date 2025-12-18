import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Typography } from "@pegasus/design-system";

const variants = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "subtitle1",
  "subtitle2",
  "body1",
  "body2",
  "button",
  "caption",
  "overline",
] as const;

const meta = {
  title: "Data Display/Typography",
  component: Typography,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: variants,
    },
    align: {
      control: "select",
      options: ["center", "inherit", "justify", "left", "right"],
    },
    color: {
      control: "select",
      options: [
        "inherit",
        "primary",
        "secondary",
        "success",
        "error",
        "info",
        "warning",
        "text.primary",
        "text.secondary",
        "text.disabled",
      ],
    },
    gutterBottom: {
      control: "boolean",
    },
    noWrap: {
      control: "boolean",
    },
    paragraph: {
      control: "boolean",
    },
    children: {
      control: "text",
    },
  },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {variants.map((variant) => (
        <div key={variant}>
          <Typography variant="caption" color="text.secondary" gutterBottom>
            {variant}
          </Typography>
          <Typography variant={variant}>
            The quick brown fox jumps over the lazy dog
          </Typography>
        </div>
      ))}
    </div>
  ),
};

export const H1: Story = {
  args: {
    variant: "h1",
    children: "Heading 1",
  },
};

export const H2: Story = {
  args: {
    variant: "h2",
    children: "Heading 2",
  },
};

export const H3: Story = {
  args: {
    variant: "h3",
    children: "Heading 3",
  },
};

export const H4: Story = {
  args: {
    variant: "h4",
    children: "Heading 4",
  },
};

export const H5: Story = {
  args: {
    variant: "h5",
    children: "Heading 5",
  },
};

export const H6: Story = {
  args: {
    variant: "h6",
    children: "Heading 6",
  },
};

export const Subtitle1: Story = {
  args: {
    variant: "subtitle1",
    children: "Subtitle 1",
  },
};

export const Subtitle2: Story = {
  args: {
    variant: "subtitle2",
    children: "Subtitle 2",
  },
};

export const Body1: Story = {
  args: {
    variant: "body1",
    children:
      "Body 1. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur unde suscipit, quam beatae rerum inventore consectetur, neque doloribus, cupiditate numquam dignissimos laborum fugiat deleniti? Eum quasi quidem quibusdam.",
  },
};

export const Body2: Story = {
  args: {
    variant: "body2",
    children:
      "Body 2. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur unde suscipit, quam beatae rerum inventore consectetur, neque doloribus, cupiditate numquam dignissimos laborum fugiat deleniti? Eum quasi quidem quibusdam.",
  },
};

export const Button: Story = {
  args: {
    variant: "button",
    children: "Button Text",
  },
};

export const Caption: Story = {
  args: {
    variant: "caption",
    children: "Caption Text",
  },
};

export const Overline: Story = {
  args: {
    variant: "overline",
    children: "Overline Text",
  },
};
