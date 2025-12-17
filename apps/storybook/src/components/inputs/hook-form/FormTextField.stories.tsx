import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormTextField } from "@pegasus/design-system";
import { useForm, FormProvider } from "react-hook-form";
import { Button } from "@pegasus/design-system";

const meta: Meta<typeof FormTextField> = {
  title: "Inputs/Hook Form/FormTextField",
  component: FormTextField,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          testField: "",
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
type Story = StoryObj<typeof FormTextField>;

export const Default: Story = {
  args: {
    name: "testField",
    label: "Test Field",
    helperText: "This is a helper text",
  },
};

export const WithError: Story = {
  args: {
    name: "testField",
    label: "Error Field",
  },
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          testField: "",
        },
        mode: "onChange",
      });

      // Force an error
      methods.setError("testField", {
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
