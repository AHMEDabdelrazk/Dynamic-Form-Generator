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
  const { register, handleSubmit } = useForm<Inputs>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input placeholder="Label" {...register("label")} />

      <input placeholder="Name" {...register("name")} />

      <select {...register("type")}>
        <option value={FieldType.Text}>Text</option>

        <option value={FieldType.Number}>Number</option>

        <option value={FieldType.Email}>Email</option>

        <option value={FieldType.TextArea}>TextArea</option>
      </select>

      <label>
        <input type="checkbox" {...register("required")} />
        Required
      </label>

      <input
        type="number"
        placeholder="Min"
        {...register("min", {
          valueAsNumber: true,
        })}
      />

      <input
        type="number"
        placeholder="Max"
        {...register("max", {
          valueAsNumber: true,
        })}
      />

      <input placeholder="Lookup Key" {...register("lookupKey")} />

      <button type="submit">Add Field</button>
    </form>
  );
};

export default FieldEditor;
