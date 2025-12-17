import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SnackbarProvider, useSnackbar, Button } from "@pegasus/design-system";

const meta: Meta<typeof SnackbarProvider> = {
  title: "Feedback/Snackbar",
  component: SnackbarProvider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof SnackbarProvider>;

const SnackbarTrigger = ({
  message,
  variant,
}: {
  message: string;
  variant: "default" | "error" | "success" | "warning" | "info";
}) => {
  const { enqueueSnackbar } = useSnackbar();

  return (
    <Button
      variant="contained"
      onClick={() => enqueueSnackbar(message, { variant })}
    >
      Show {variant} Snackbar
    </Button>
  );
};

export const Default: Story = {
  render: () => (
    <SnackbarProvider>
      <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
        <SnackbarTrigger
          message="This is a success message!"
          variant="success"
        />
        <SnackbarTrigger message="This is an error message!" variant="error" />
        <SnackbarTrigger
          message="This is a warning message!"
          variant="warning"
        />
        <SnackbarTrigger message="This is an info message!" variant="info" />
      </div>
    </SnackbarProvider>
  ),
};
