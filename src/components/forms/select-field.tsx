import { FormField } from "@/components/forms/form-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SelectFieldProps = Omit<React.ComponentProps<typeof Select>, "name" | "children"> & {
  name: string;
  label: string;
  options: readonly { value: string; label: string }[];
  id?: string;
  error?: string;
  placeholder?: string;
  wrapperClassName?: string;
};

export function SelectField({
  name,
  label,
  options,
  id = name,
  error,
  placeholder = label,
  wrapperClassName,
  ...props
}: SelectFieldProps) {
  return (
    <FormField id={id} label={label} error={error} className={wrapperClassName}>
      <Select name={name} {...props}>
        <SelectTrigger
          id={id}
          variant="theme"
          size="th"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent position="popper">
          {options.map((opsi) => (
            <SelectItem key={opsi.value} value={opsi.value}>
              {opsi.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormField>
  );
}
