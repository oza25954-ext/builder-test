import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormSwitch } from "@pegasus/design-system";
import { useForm, FormProvider } from "react-hook-form";
import { Button } from "@pegasus/design-system";

const meta: Meta<typeof FormSwitch> = {
  title: "Inputs/Hook Form/FormSwitch",
  component: FormSwitch,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          testSwitch: false,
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
type Story = StoryObj<typeof FormSwitch>;

export const Default: Story = {
  args: {
    name: "testSwitch",
    label: "Enable Feature",
  },
};

export const CheckedByDefault: Story = {
  args: {
    name: "checkedSwitch",
    label: "Already Enabled",
  },
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          checkedSwitch: true,
        },
      });
      return (
        <FormProvider {...methods}>
          <Story />
        </FormProvider>
      );
    },
  ],
};
