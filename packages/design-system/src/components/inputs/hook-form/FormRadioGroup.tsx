"use client";

import { Controller, useFormContext } from "react-hook-form";
import { RadioGroup, RadioGroupProps } from "../RadioGroup";
import { FormLabel } from "../FormLabel";
import { FormControl, FormHelperText } from "@mui/material";

export type FormRadioGroupProps = RadioGroupProps & {
  name: string;
  label?: string;
  helperText?: string;
};

export const FormRadioGroup = ({
  name,
  label,
  helperText,
  children,
  ...other
}: FormRadioGroupProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl error={!!error} component="fieldset" variant="standard">
          {label && <FormLabel component="legend">{label}</FormLabel>}
          <RadioGroup {...field} {...other}>
            {children}
          </RadioGroup>
          {(!!error || helperText) && (
            <FormHelperText>
              {error ? error.message : helperText}
            </FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
};
