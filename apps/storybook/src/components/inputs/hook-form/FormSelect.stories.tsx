import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormSelect, MenuItem } from "@pegasus/design-system";
import { useForm, FormProvider } from "react-hook-form";
import { Button } from "@pegasus/design-system";

const meta: Meta<typeof FormSelect> = {
  title: "Inputs/Hook Form/FormSelect",
  component: FormSelect,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          testSelect: "",
        },
      });
      return (
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit((data) => {
              console.log(data);
              alert(JSON.stringify(data, null, 2));
            })}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              minWidth: "300px",
            }}
          >
            <Story />
            <Button type="submit" variant="contained">
              Submit
            </Button>
          </form>
        </FormProvider>
      );
    },
  ],
};

export default meta;
type Story = StoryObj<typeof FormSelect>;

export const Default: Story = {
  args: {
    name: "testSelect",
    label: "Test Select",
    helperText: "Select an option",
    children: [
      <MenuItem key="1" value="option1">
        Option 1
      </MenuItem>,
      <MenuItem key="2" value="option2">
        Option 2
      </MenuItem>,
      <MenuItem key="3" value="option3">
        Option 3
      </MenuItem>,
    ],
  },
};

export const WithError: Story = {
  args: {
    name: "testSelect",
    label: "Error Select",
    children: [
      <MenuItem key="1" value="option1">
        Option 1
      </MenuItem>,
      <MenuItem key="2" value="option2">
        Option 2
      </MenuItem>,
    ],
  },
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          testSelect: "",
        },
        mode: "onChange",
      });

      // Force an error
      methods.setError("testSelect", {
        type: "manual",
        message: "This field has an error",
      });

      return (
        <FormProvider {...methods}>
          <form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              minWidth: "300px",
            }}
          >
            <Story />
          </form>
        </FormProvider>
      );
    },
  ],
};
