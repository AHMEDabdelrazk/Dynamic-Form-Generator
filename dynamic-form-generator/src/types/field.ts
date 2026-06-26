export const FieldType = {
  Text: "text",
  Number: "number",
  Date: "date",
  Select: "select",
  MultiSelect: "multiselect",
  Checkbox: "checkbox",
  Radio: "radio",
  TextArea: "textarea",
  Email: "email",
  Phone: "phone",
} as const;

export type FieldType = (typeof FieldType)[keyof typeof FieldType];

export interface FieldOption {
  value: string;
  label: string;
}

export interface FieldValidation {
  required: boolean;
  regex?: string;
  min?: number;
  max?: number;
}

export interface FieldConfig {
  optionsMode?: "static" | "lookup";
  options?: FieldOption[];
  lookupKey?: string;
  activeOnly?: boolean;
}

export interface Field {
  id: string;
  type: FieldType;
  label: string;
  name: string;
  order: number;
  groupKey?: string;
  bindingKey: string;
  validation: FieldValidation;
  config?: FieldConfig;
}