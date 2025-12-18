import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormTextField, Button } from "@pegasus/design-system";
import { useForm, FormProvider } from "react-hook-form";

const meta: Meta<typeof FormTextField> = {
  title: "Inputs/Hook Form/FormTextField",
  component: FormTextField,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["filled", "outlined", "standard"],
    },
    size: {
      control: "select",
      options: ["small", "medium"],
    },
    fullWidth: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    required: {
      control: "boolean",
    },
    color: {
      control: "select",
      options: ["primary", "secondary", "error", "info", "success", "warning"],
    },
  },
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
              minWidth: "350px",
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
    label: "Username",
    helperText: "Enter your username",
    fullWidth: true,
  },
};

export const Password: Story = {
  args: {
    name: "testField",
    label: "Password",
    type: "password",
    fullWidth: true,
  },
};
