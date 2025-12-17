import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormCheckbox } from "@pegasus/design-system";
import { useForm, FormProvider } from "react-hook-form";
import { Button } from "@pegasus/design-system";

const meta: Meta<typeof FormCheckbox> = {
  title: "Inputs/Hook Form/FormCheckbox",
  component: FormCheckbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          terms: false,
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
type Story = StoryObj<typeof FormCheckbox>;

export const Default: Story = {
  args: {
    name: "terms",
    label: "I agree to the terms and conditions",
  },
};

export const WithError: Story = {
  args: {
    name: "termsError",
    label: "Required Checkbox",
  },
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          termsError: false,
        },
      });

      methods.setError("termsError", {
        type: "manual",
        message: "You must agree to continue",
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
