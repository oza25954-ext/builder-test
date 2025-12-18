import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Tabs, Tab, Box, Typography } from "@pegasus/design-system";
import { useState } from "react";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["standard", "scrollable", "fullWidth"],
    },
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    centered: {
      control: "boolean",
    },
    indicatorColor: {
      control: "select",
      options: ["primary", "secondary"],
    },
    textColor: {
      control: "select",
      options: ["primary", "secondary", "inherit"],
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
      setValue(newValue);
    };

    return (
      <Box sx={{ width: 500 }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
            {...args}
          >
            <Tab label="Item One" />
            <Tab label="Item Two" />
            <Tab label="Item Three" />
          </Tabs>
        </Box>
        <Box sx={{ p: 3 }}>
          <Typography>Content for Tab {value + 1}</Typography>
        </Box>
      </Box>
    );
  },
};
