import { useState } from "react";

import FormCard from "../../components/Card/FormCard";
import FormModal from "../../components/Modal/FormModal";

import { useFormsStore } from "../../store/formsStore";

const FormsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { forms, createForm, deleteForm } = useFormsStore();

  return (
    <div className="page">
      <h1>Forms</h1>

      <button onClick={() => setIsModalOpen(true)}>+ New Form</button>

      {forms.map((form) => (
        <FormCard key={form.id} form={form} onDelete={deleteForm} />
      ))}

      {isModalOpen && (
        <FormModal
          onClose={() => setIsModalOpen(false)}
          onCreate={createForm}
        />
      )}
    </div>
  );
};

export default FormsPage;
