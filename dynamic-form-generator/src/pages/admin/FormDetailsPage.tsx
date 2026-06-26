import { useParams } from "react-router-dom";

import { useFormsStore } from "../../store/formsStore";

import { VersionStatus } from "../../types";

import { Link } from "react-router-dom";

const FormDetailsPage = () => {
  const { formId } = useParams();

  const form = useFormsStore((state) => state.getFormById(formId!));

  const createVersion = useFormsStore((state) => state.createVersion);

  const publishVersion = useFormsStore((state) => state.publishVersion);

  if (!form) {
    return <h2>Form not found</h2>;
  }

  return (
    <div className="page">
      <h1>{form.name}</h1>

      <p>
        <strong>Code:</strong> {form.code}
      </p>

      <p>
        <strong>Description:</strong> {form.description}
      </p>

      <hr />

      <h2>Versions</h2>

      <button onClick={() => createVersion(form.id)}>+ New Version</button>

      {form.versions.map((version) => (
        <div
          key={version.id}
          className="card"
          style={{
            border: "1px solid #ccc",
            padding: "12px",
            marginTop: "12px",
          }}
        >
          <h3>V{version.versionNumber}</h3>

          <p>Status: {version.status}</p>

          {version.status !== VersionStatus.Published && (
            <button onClick={() => publishVersion(form.id, version.id)}>
              <span className={`badge ${version.status}`}>
                {version.status}
              </span>
            </button>
          )}
          <Link to={`/admin/forms/${form.id}/versions/${version.id}`}>
            Builder
          </Link>
        </div>
      ))}
    </div>
  );
};

export default FormDetailsPage;
