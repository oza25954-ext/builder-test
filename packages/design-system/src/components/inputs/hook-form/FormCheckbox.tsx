"use client";

import { FormControl, FormHelperText } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

import { Checkbox, type CheckboxProps } from "../Checkbox";
import { FormControlLabel } from "../FormControlLabel";

export type FormCheckboxProps = {
  helperText?: string;
  label: string;
  name: string;
} & CheckboxProps;

export const FormCheckbox = ({
  helperText,
  label,
  name,
  ...other
}: FormCheckboxProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <FormControl component="fieldset" error={!!error} variant="standard">
          <FormControlLabel
            control={<Checkbox {...field} checked={field.value} {...other} />}
            label={label}
          />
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
