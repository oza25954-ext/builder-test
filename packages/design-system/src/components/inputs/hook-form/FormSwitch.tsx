"use client";

import { Controller, useFormContext } from "react-hook-form";

import { FormControlLabel } from "../FormControlLabel";
import { Switch, type SwitchProps } from "../Switch";

export type FormSwitchProps = {
  label?: string;
  name: string;
} & SwitchProps;

export const FormSwitch = ({ label, name, ...other }: FormSwitchProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <FormControlLabel
          control={<Switch {...field} checked={field.value} {...other} />}
          label={label}
        />
      )}
    />
  );
};
