import { useForm } from "react-hook-form";
import { FieldType } from "../../types";

type Inputs = {
  label: string;
  name: string;
  type: FieldType;
  required: boolean;
  min?: number;
  max?: number;
  lookupKey?: string;
};

interface FieldEditorProps {
  onSubmit: (data: Inputs) => void;
}

const FieldEditor = ({ onSubmit }: FieldEditorProps) => {
  const { register, handleSubmit, watch } = useForm<Inputs>();
  const fieldType = watch("type");
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input placeholder="Label" {...register("label")} />

      <input placeholder="Name" {...register("name")} />

      <select {...register("type")}>
        <option value={FieldType.Text}>Text</option>

        <option value={FieldType.Number}>Number</option>

        <option value={FieldType.Email}>Email</option>

        <option value={FieldType.TextArea}>TextArea</option>

        <option value={FieldType.Select}>Select</option>
      </select>

      <label>
        <input type="checkbox" {...register("required")} />
        Required
      </label>

      {fieldType === FieldType.Number && (
        <>
          <label>Minimum Value</label>

          <input type="number" {...register("min", { valueAsNumber: true })} />

          <label>Maximum Value</label>

          <input type="number" {...register("max", { valueAsNumber: true })} />
        </>
      )}

      {fieldType === FieldType.Select && (
        <>
          <label>Lookup Key</label>

          <input placeholder="countries" {...register("lookupKey")} />
        </>
      )}

      <button type="submit">Add Field</button>
    </form>
  );
};

export default FieldEditor;
