import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { TextField, TextFieldProps } from "./TextField";

export interface FormTextFieldProps<T extends FieldValues> extends Omit<
  TextFieldProps,
  "name" | "error" | "helperText"
> {
  name: FieldPath<T>;
  control: Control<T>;
}

export function FormTextField<T extends FieldValues>({
  name,
  control,
  ...props
}: FormTextFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          {...props}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
        />
      )}
    />
  );
}
