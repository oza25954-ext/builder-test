import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { FormControl, FormControlProps } from "./FormControl";
import { InputLabel } from "./InputLabel";
import { Select, SelectProps } from "./Select";
import { Typography } from "../typography/Typography";

export interface FormSelectProps<T extends FieldValues> extends Omit<
  SelectProps,
  "name" | "error"
> {
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
  formControlProps?: FormControlProps;
  children: React.ReactNode;
}

export function FormSelect<T extends FieldValues>({
  name,
  control,
  label,
  formControlProps,
  children,
  ...props
}: FormSelectProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <FormControl
          size="small"
          sx={{ minWidth: 200 }}
          {...formControlProps}
          error={!!fieldState.error}
        >
          <InputLabel>{label}</InputLabel>
          <Select
            {...field}
            {...props}
            label={label}
            error={!!fieldState.error}
          >
            {children}
          </Select>
          {fieldState.error && (
            <Typography
              variant="caption"
              color="error"
              sx={{ mt: 0.5, ml: 1.5 }}
            >
              {fieldState.error.message}
            </Typography>
          )}
        </FormControl>
      )}
    />
  );
}
