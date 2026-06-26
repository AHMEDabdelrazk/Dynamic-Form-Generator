import "./FormModal.css";

import { useForm } from "react-hook-form";

type FormInputs = {
    name: string;
    code: string;
    description: string;
};

interface FormModalProps {

    onClose: () => void;

    onCreate: (
        name: string,
        code: string,
        description: string
    ) => void;
};

const FormModal = ({
  onClose,
  onCreate,
}: FormModalProps) => {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormInputs>();

  const submit = (data: FormInputs) => {
    onCreate(
      data.name,
      data.code,
      data.description
    );

    reset();

    onClose();
  };

  return (
  <div className="modal-overlay">
    <div className="modal">
      <h2>Create Form</h2>

      <form onSubmit={handleSubmit(submit)}>

        <label>Name</label>

        <input
          {...register("name", {
            required: "Name is required",
          })}
        />

        {errors.name && (
          <p>{errors.name.message}</p>
        )}

        <label>Code</label>

        <input
          {...register("code", {
            required: "Code is required",
          })}
        />

        {errors.code && (
          <p>{errors.code.message}</p>
        )}

        <label>Description</label>

        <textarea {...register("description")} />

        <div className="buttons">
          <button
            type="button"
            onClick={onClose}
          >
            Cancel
          </button>

          <button type="submit">
            Create
          </button>
        </div>

      </form>
    </div>
  </div>
);
};
export default FormModal;