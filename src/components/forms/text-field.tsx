import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type BaseProps = {
  name: string;
  label: string;
  id?: string;
  error?: string;
  wrapperClassName?: string;
};

type TextFieldProps = BaseProps &
  Omit<React.ComponentProps<typeof Input>, "id" | "name">;

export function TextField({
  name,
  label,
  id = name,
  error,
  wrapperClassName,
  placeholder = label,
  className,
  ...props
}: TextFieldProps) {
  return (
    <FormField id={id} label={label} error={error} className={wrapperClassName}>
      <Input
        id={id}
        name={name}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        variant="theme"
        size="th"
        className={className}
        {...props}
      />
    </FormField>
  );
}

type TextareaFieldProps = BaseProps &
  Omit<React.ComponentProps<typeof Textarea>, "id" | "name">;

export function TextareaField({
  name,
  label,
  id = name,
  error,
  wrapperClassName,
  placeholder = label,
  className,
  children,
  ...props
}: TextareaFieldProps) {
  return (
    <FormField id={id} label={label} error={error} className={wrapperClassName}>
      <Textarea
        id={id}
        name={name}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        variant="theme"
        size="th"
        className={cn("min-h-[150px] py-4", className)}
        {...props}
      />
      {children}
    </FormField>
  );
}
