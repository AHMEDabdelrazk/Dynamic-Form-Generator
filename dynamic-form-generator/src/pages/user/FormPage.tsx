import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";

import { useFormsStore } from "../../store/formsStore";
import { useSubmissionStore } from "../../store/submissionStore";

import { VersionStatus } from "../../types";
import { useLookupStore } from "../../store/lookupStore";

const FormPage = () => {
  const { formId } = useParams();

  const form = useFormsStore((state) => state.getFormById(formId!));

  const submit = useSubmissionStore((state) => state.submit);
  const getLookup = useLookupStore((state) => state.getLookup);
  const { register, handleSubmit, reset } = useForm();

  if (!form) {
    return <h2>Form not found</h2>;
  }

  const version = form.versions.find(
    (v) => v.status === VersionStatus.Published,
  );

  if (!version) {
    return <h2>No published version</h2>;
  }

  const onSubmit = (data: Record<string, unknown>) => {
    submit(form.id, version.id, data);

    alert("Submitted Successfully");

    reset();

    console.log(data);
  };

  return (
    <div className="page">
      <h1>{form.name}</h1>

      <p>{form.description}</p>

      <form onSubmit={handleSubmit(onSubmit)}>
        {version.fields.map((field) => (
          <div
            key={field.id}
            className="field"
            style={{
              marginBottom: 20,
            }}
          >
            <label>{field.label}</label>

            <br />

            {field.type === "text" && (
              <input
                type="text"
                {...register(field.name, {
                  required: field.validation.required,
                })}
              />
            )}

            {field.type === "email" && (
              <input
                type="email"
                {...register(field.name, {
                  required: field.validation.required,
                })}
              />
            )}

            {field.type === "number" && (
              <input
                type="number"
                {...register(field.name, {
                  required: field.validation.required,

                  min: field.validation.min,

                  max: field.validation.max,
                })}
              />
            )}

            {field.type === "textarea" && (
              <textarea
                {...register(field.name, {
                  required: field.validation.required,
                })}
              />
            )}

            {field.type === "select" && (
              <select {...register(field.name)}>
                <option value="">Select...</option>

                {getLookup(field.config?.lookupKey ?? "")?.values.map(
                  (option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ),
                )}
              </select>
            )}
          </div>
        ))}

        <button type="submit" className="mt">
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormPage;
