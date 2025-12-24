"use client";

import { Controller, useFormContext } from "react-hook-form";

import { TextField, type TextFieldProps } from "../TextField";

export type FormTextFieldProps = {
  name: string;
} & TextFieldProps;

export const FormTextField = ({
  helperText,
  name,
  ...other
}: FormTextFieldProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          error={!!error}
          fullWidth
          helperText={error ? error.message : helperText}
          value={field.value || ""} // Ensure controlled input
          {...other}
        />
      )}
    />
  );
};
