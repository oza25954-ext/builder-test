"use client";

import { FormControl, FormHelperText } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

import { FormLabel } from "../FormLabel";
import { RadioGroup, type RadioGroupProps } from "../RadioGroup";

export type FormRadioGroupProps = {
  helperText?: string;
  label?: string;
  name: string;
} & RadioGroupProps;

export const FormRadioGroup = ({
  children,
  helperText,
  label,
  name,
  ...other
}: FormRadioGroupProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <FormControl component="fieldset" error={!!error} variant="standard">
          {label ? <FormLabel component="legend">{label}</FormLabel> : null}
          <RadioGroup {...field} {...other}>
            {children}
          </RadioGroup>
          {!!error || helperText ? (
            <FormHelperText>
              {error ? error.message : helperText}
            </FormHelperText>
          ) : null}
        </FormControl>
      )}
    />
  );
};
