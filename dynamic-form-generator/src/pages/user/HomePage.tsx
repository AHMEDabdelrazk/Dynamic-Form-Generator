import { Link } from "react-router-dom";
import { VersionStatus } from "../../types";
import { useFormsStore } from "../../store/formsStore";

const HomePage = () => {
  const forms = useFormsStore((state) => state.forms);

  const publishedForms = forms.filter((form) =>
    form.versions.some((v) => v.status === VersionStatus.Published),
  );

  return (
    <div>
      <h1>User Portal</h1>

      <h2>Available Forms</h2>

      {publishedForms.map((form) => (
        <div key={form.id} className="card">
          <Link to={`/forms/${form.id}`}>{form.name}</Link>
        </div>
      ))}
    </div>
  );
};

export default HomePage;
