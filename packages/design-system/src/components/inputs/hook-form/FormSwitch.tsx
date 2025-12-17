"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Switch, SwitchProps } from "../Switch";
import { FormControlLabel } from "../FormControlLabel";

export type FormSwitchProps = SwitchProps & {
  name: string;
  label?: string;
};

export const FormSwitch = ({ name, label, ...other }: FormSwitchProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControlLabel
          control={<Switch {...field} checked={field.value} {...other} />}
          label={label}
        />
      )}
    />
  );
};
