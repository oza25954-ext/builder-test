import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Stepper, Step, StepLabel, Button, Box } from "@pegasus/design-system";
import { useState } from "react";

const steps = [
  "Select campaign settings",
  "Create an ad group",
  "Create an ad",
];

const meta = {
  title: "Navigation/Stepper",
  component: Stepper,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    alternativeLabel: {
      control: "boolean",
    },
    nonLinear: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    orientation: "horizontal",
    alternativeLabel: false,
  },
  render: (args) => {
    const [activeStep, setActiveStep] = useState(0);

    const handleNext = () => {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
      setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    return (
      <Box sx={{ width: "100%" }}>
        <Stepper activeStep={activeStep} {...args}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
          <Button
            color="inherit"
            disabled={activeStep === 0}
            onClick={handleBack}
            sx={{ mr: 1 }}
          >
            Back
          </Button>
          <Box sx={{ flex: "1 1 auto" }} />
          <Button onClick={handleNext} disabled={activeStep === steps.length}>
            {activeStep === steps.length - 1
              ? "Finish"
              : activeStep >= steps.length
                ? "Done"
                : "Next"}
          </Button>
        </Box>
      </Box>
    );
  },
};
