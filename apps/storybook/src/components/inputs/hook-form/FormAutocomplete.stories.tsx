import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormAutocomplete } from "@pegasus/design-system";
import { useForm, FormProvider } from "react-hook-form";
import { Button } from "@pegasus/design-system";

const meta: Meta<typeof FormAutocomplete> = {
  title: "Inputs/Hook Form/FormAutocomplete",
  component: FormAutocomplete,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          movie: null,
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
type Story = StoryObj<typeof FormAutocomplete>;

type Movie = {
  label: string;
  year: number;
};

const movies: Movie[] = [
  { label: "The Shawshank Redemption", year: 1994 },
  { label: "The Godfather", year: 1972 },
  { label: "The Godfather: Part II", year: 1974 },
  { label: "The Dark Knight", year: 2008 },
  { label: "12 Angry Men", year: 1957 },
  { label: "Schindler's List", year: 1993 },
  { label: "Pulp Fiction", year: 1994 },
];

export const Default: Story = {
  args: {
    name: "movie",
    label: "Select Movie",
    options: movies,
    getOptionLabel: (option: unknown) => (option as Movie).label,
    isOptionEqualToValue: (option: unknown, value: unknown) =>
      (option as Movie).label === (value as Movie).label,
  },
};

export const WithError: Story = {
  args: {
    name: "movieError",
    label: "Favorite Movie",
    options: movies,
    getOptionLabel: (option: unknown) => (option as Movie).label,
  },
  decorators: [
    (Story) => {
      const methods = useForm({
        defaultValues: {
          movieError: null,
        },
      });

      methods.setError("movieError", {
        type: "manual",
        message: "Please select a movie",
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
