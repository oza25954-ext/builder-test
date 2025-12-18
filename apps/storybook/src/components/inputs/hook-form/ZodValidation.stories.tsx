import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  FormTextField,
  FormSelect,
  FormCheckbox,
  FormSwitch,
  Button,
  Stack,
  MenuItem,
} from "@pegasus/design-system";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const schema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.email("Invalid email address"),
  role: z.string().min(1, "Please select a role"),
  terms: z.boolean().refine((val) => val === true, "You must accept terms"),
  notifications: z.boolean(),
});

type FormData = z.infer<typeof schema>;

const meta: Meta = {
  title: "Inputs/Hook Form/Zod Validation",
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;

export const Demo: StoryObj = {
  render: () => {
    const methods = useForm<FormData>({
      resolver: zodResolver(schema),
      defaultValues: {
        username: "",
        email: "",
        role: "",
        terms: false,
        notifications: true,
      },
    });

    const onSubmit = (data: FormData) => {
      console.log("Form Data:", data);
      alert(JSON.stringify(data, null, 2));
    };

    return (
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          style={{ minWidth: "400px" }}
        >
          <Stack spacing={3}>
            <FormTextField
              name="username"
              label="Username"
              placeholder="Enter username"
            />

            <FormTextField
              name="email"
              label="Email"
              placeholder="Enter email"
            />

            <FormSelect name="role" label="Role">
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="guest">Guest</MenuItem>
            </FormSelect>

            <FormCheckbox
              name="terms"
              label="I accept the terms and conditions"
            />

            <FormSwitch name="notifications" label="Enable notifications" />

            <Button type="submit" variant="contained" fullWidth>
              Submit
            </Button>

            <Button
              type="button"
              variant="outlined"
              onClick={() => methods.reset()}
              fullWidth
            >
              Reset
            </Button>
          </Stack>
        </form>
      </FormProvider>
    );
  },
};
