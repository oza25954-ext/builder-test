"use client";

import { Controller, useFormContext } from "react-hook-form";
import { TextField, TextFieldProps } from "../TextField";

export type FormTextFieldProps = TextFieldProps & {
  name: string;
};

export const FormTextField = ({
  name,
  helperText,
  ...other
}: FormTextFieldProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          fullWidth
          value={field.value || ""} // Ensure controlled input
          error={!!error}
          helperText={error ? error.message : helperText}
          {...other}
        />
      )}
    />
  );
};
