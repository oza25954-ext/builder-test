"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Checkbox, CheckboxProps } from "../Checkbox";
import { FormControlLabel } from "../FormControlLabel";
import { FormControl, FormHelperText } from "@mui/material";

export type FormCheckboxProps = CheckboxProps & {
  name: string;
  label: string;
  helperText?: string;
};

export const FormCheckbox = ({
  name,
  label,
  helperText,
  ...other
}: FormCheckboxProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl error={!!error} component="fieldset" variant="standard">
          <FormControlLabel
            control={<Checkbox {...field} checked={field.value} {...other} />}
            label={label}
          />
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
