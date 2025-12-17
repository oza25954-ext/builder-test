import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  FormRadioGroup,
  FormControlLabel,
  Radio,
} from "@pegasus/design-system";
import { useForm, FormProvider } from "react-hook-form";
import { Button } from "@pegasus/design-system";

const meta: Meta<typeof FormRadioGroup> = {
  title: "Inputs/Hook Form/FormRadioGroup",
  component: FormRadioGroup,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          gender: "",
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
type Story = StoryObj<typeof FormRadioGroup>;

export const Default: Story = {
  args: {
    name: "gender",
    label: "Gender",
    children: [
      <FormControlLabel
        key="female"
        value="female"
        control={<Radio />}
        label="Female"
      />,
      <FormControlLabel
        key="male"
        value="male"
        control={<Radio />}
        label="Male"
      />,
      <FormControlLabel
        key="other"
        value="other"
        control={<Radio />}
        label="Other"
      />,
    ],
  },
};

export const WithError: Story = {
  args: {
    name: "genderError",
    label: "Gender (Required)",
    children: [
      <FormControlLabel
        key="female"
        value="female"
        control={<Radio />}
        label="Female"
      />,
      <FormControlLabel
        key="male"
        value="male"
        control={<Radio />}
        label="Male"
      />,
    ],
  },
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          genderError: "",
        },
      });

      methods.setError("genderError", {
        type: "manual",
        message: "Please select an option",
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
