import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { FormControlLabel, FormControlLabelProps } from "./FormControlLabel";
import { Switch } from "./Switch";

export interface FormSwitchProps<T extends FieldValues> extends Omit<
  FormControlLabelProps,
  "control" | "name"
> {
  name: FieldPath<T>;
  control: Control<T>;
}

export function FormSwitch<T extends FieldValues>({
  name,
  control,
  ...props
}: FormSwitchProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControlLabel
          control={
            <Switch
              checked={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              name={field.name}
            />
          }
          {...props}
        />
      )}
    />
  );
}
