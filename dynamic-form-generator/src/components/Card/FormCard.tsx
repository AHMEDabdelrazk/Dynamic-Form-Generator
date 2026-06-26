import "./FormCard.css";
import type { Form } from "../../types";
import { Link } from "react-router-dom";

interface Props {
  form: Form;
  onDelete: (id: string) => void;
}

const FormCard = ({ form, onDelete }: Props) => {
  return (
    <div className="card">
      <div>
        <h3>{form.name}</h3>
        <p>{form.code}</p>
        <p>{form.description}</p>
      </div>

      <div>
        <Link to={`/admin/forms/${form.id}`}>Details</Link>

        <button onClick={() => onDelete(form.id)}>Delete</button>
      </div>
    </div>
  );
};

export default FormCard;
