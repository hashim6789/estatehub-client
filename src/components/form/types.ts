export type FieldOption = { label: string; value: string | number };

export type FieldDef<T extends Record<string, unknown>> = {
  name: keyof T & string;
  label: string;
  type: "text" | "email" | "password" | "number" | "textarea" | "select" | "checkbox" | "file";
  placeholder?: string;
  options?: readonly FieldOption[];
  rows?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  accept?: string;
  multiple?: boolean;
};
