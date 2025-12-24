"use client";

import { Controller, useFormContext } from "react-hook-form";

import { Autocomplete, type AutocompleteProps } from "../Autocomplete";
import { TextField } from "../TextField";

export type FormAutocompleteProps<
  T,
  Multiple extends boolean | undefined = undefined,
  DisableClearable extends boolean | undefined = undefined,
  FreeSolo extends boolean | undefined = undefined,
> = {
  helperText?: string;
  label?: string;
  name: string;
} & Omit<
  AutocompleteProps<T, Multiple, DisableClearable, FreeSolo>,
  "renderInput"
>;

export const FormAutocomplete = <
  T,
  Multiple extends boolean | undefined = undefined,
  DisableClearable extends boolean | undefined = undefined,
  FreeSolo extends boolean | undefined = undefined,
>({
  helperText,
  label,
  name,
  ...other
}: FormAutocompleteProps<T, Multiple, DisableClearable, FreeSolo>) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <Autocomplete
          {...field}
          {...other}
          onChange={(_, data) => field.onChange(data)}
          renderInput={(params) => (
            <TextField
              {...params}
              error={!!error}
              helperText={error ? error.message : helperText}
              label={label}
            />
          )}
        />
      )}
    />
  );
};
