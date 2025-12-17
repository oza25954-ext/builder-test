"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Select, SelectProps } from "../Select";
import { FormControl, FormHelperText, InputLabel } from "@mui/material";

export type FormSelectProps = SelectProps & {
  name: string;
  label?: string;
  helperText?: string;
};

export const FormSelect = ({
  name,
  label,
  helperText,
  ...other
}: FormSelectProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl fullWidth error={!!error}>
          {label && <InputLabel>{label}</InputLabel>}
          <Select {...field} label={label} error={!!error} {...other} />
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
