import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  type SelectChangeEvent,
} from "@pegasus/design-system";
import { useState } from "react";

const meta: Meta<typeof Select> = {
  title: "Inputs/Select",
  component: Select,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "300px", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
  render: (args) => (
    <FormControl fullWidth>
      <InputLabel id="demo-simple-select-label">Age</InputLabel>
      <Select
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        label="Age"
        defaultValue={10}
        {...args}
      >
        <MenuItem value={10}>Ten</MenuItem>
        <MenuItem value={20}>Twenty</MenuItem>
        <MenuItem value={30}>Thirty</MenuItem>
      </Select>
    </FormControl>
  ),
};

export const WithState: Story = {
  render: (args) => {
    const [age, setAge] = useState("10");

    const handleChange = (event: SelectChangeEvent<unknown>) => {
      setAge(event.target.value as string);
    };

    return (
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label-state">Age</InputLabel>
        <Select
          labelId="demo-simple-select-label-state"
          id="demo-simple-select-state"
          value={age}
          label="Age"
          onChange={handleChange}
          {...args}
        >
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    );
  },
};

export const Multiple: Story = {
  render: (args) => {
    const [personName, setPersonName] = useState<string[]>([]);

    const handleChange = (event: SelectChangeEvent<unknown>) => {
      const {
        target: { value },
      } = event;
      setPersonName(
        // On autofill we get a stringified value.
        typeof value === "string" ? value.split(",") : (value as string[]),
      );
    };

    return (
      <FormControl fullWidth>
        <InputLabel id="demo-multiple-name-label">Name</InputLabel>
        <Select
          labelId="demo-multiple-name-label"
          id="demo-multiple-name"
          multiple
          value={personName}
          onChange={handleChange}
          label="Name"
          {...args}
        >
          {["Oliver", "Van", "April", "Ralph", "Omar"].map((name) => (
            <MenuItem key={name} value={name}>
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  },
};
