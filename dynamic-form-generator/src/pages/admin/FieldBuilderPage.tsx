import { useParams } from "react-router-dom";
import { v4 as uuid } from "uuid";
import FieldEditor from "../../components/FieldEditor/FieldEditor";
import { useFormsStore } from "../../store/formsStore";
import type { Field } from "../../types";
import { VersionStatus } from "../../types";

const FieldBuilderPage = () => {
  const { formId, versionId } = useParams();
  const addField = useFormsStore((state) => state.addField);
  const removeField = useFormsStore((state) => state.removeField);
  const form = useFormsStore((state) => state.getFormById(formId!));
  const version = form?.versions.find((v) => v.id === versionId);
  const isDraft = version?.status === VersionStatus.Draft;
  if (!form || !version) {
    return <h2>Version not found</h2>;
  }

  const handleAddField = (data: {
    label: string;
    name: string;
    type: any;
    required: boolean;
    min?: number;
    max?: number;
  }) => {
    if (
      version.fields.some(
        (field) =>
          field.name.trim().toLowerCase() === data.name.trim().toLowerCase(),
      )
    ) {
      alert("Field name must be unique.");
      return;
    }

    const field: Field = {
      id: uuid(),

      label: data.label,

      name: data.name,

      type: data.type,

      order: version.fields.length + 1,

      bindingKey: data.name,

      validation: {
        required: data.required,
        min: data.min,
        max: data.max,
      },
      config: {
        lookupKey: data.lookupKey,
      },
    };

    addField(form.id, version.id, field);
  };

  return (
    <div className="page">
      <h1>Field Builder</h1>

      {isDraft ? (
        <FieldEditor onSubmit={handleAddField} />
      ) : (
        <p>This version is read-only.</p>
      )}

      <hr />

      <h2>Fields</h2>

      {version.fields.map((field) => (
        <div key={field.id} className="card">
          <strong>{field.label}</strong>

          {" - "}

          {field.type}

          {field.validation.required && " (Required)"}

          {isDraft && (
            <button onClick={() => removeField(form.id, version.id, field.id)}>
              Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default FieldBuilderPage;
