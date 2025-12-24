"use client";

import { FormControl, FormHelperText, InputLabel } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

import { Select, type SelectProps } from "../Select";

export type FormSelectProps = {
  helperText?: string;
  label?: string;
  name: string;
} & SelectProps;

export const FormSelect = ({
  helperText,
  label,
  name,
  ...other
}: FormSelectProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <FormControl error={!!error} fullWidth>
          {label ? <InputLabel>{label}</InputLabel> : null}
          <Select {...field} error={!!error} label={label} {...other} />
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
