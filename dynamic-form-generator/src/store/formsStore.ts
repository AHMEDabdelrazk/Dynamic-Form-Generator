import { create } from "zustand";
import type { Form } from "../types";
import { v4 as uuid } from "uuid";
import { VersionStatus } from "../types";
import type { Field } from "../types";

interface FormsStore {
  forms: Form[];

  createForm: (name: string, code: string, description?: string) => void;
  updateForm: (form: Form) => void;
  deleteForm: (id: string) => void;
  createVersion: (formId: string) => void;
  publishVersion: (formId: string, versionId: string) => void;
  getFormById: (id: string) => Form | undefined;
  addField: (formId: string, versionId: string, field: Field) => void;
  removeField: (formId: string, versionId: string, fieldId: string) => void;
}

export const useFormsStore = create<FormsStore>((set, get) => ({
  forms: [],

  createForm: (name, code, description) =>
    set((state) => ({
      forms: [
        ...state.forms,
        {
          id: uuid(),
          name,
          code,
          description,
          versions: [
            {
              id: uuid(),
              versionNumber: 1,
              status: VersionStatus.Draft,
              createdAt: new Date().toISOString(),
              fields: [],
            },
          ],
        },
      ],
    })),

  updateForm: (updatedForm) =>
    set((state) => ({
      forms: state.forms.map((form) =>
        form.id === updatedForm.id ? updatedForm : form,
      ),
    })),

  deleteForm: (id) =>
    set((state) => ({
      forms: state.forms.filter((form) => form.id !== id),
    })),

  getFormById: (id) => get().forms.find((form) => form.id === id),

  createVersion: (formId) =>
    set((state) => ({
      forms: state.forms.map((form) => {
        if (form.id !== formId) {
          return form;
        }

        const latestVersion = form.versions[form.versions.length - 1];

        const newVersion = {
          id: uuid(),
          versionNumber: latestVersion.versionNumber + 1,
          status: VersionStatus.Draft,
          createdAt: new Date().toISOString(),

          fields: [...latestVersion.fields],
        };

        return {
          ...form,
          versions: [...form.versions, newVersion],
        };
      }),
    })),

  publishVersion: (formId, versionId) =>
    set((state) => ({
      forms: state.forms.map((form) => {
        if (form.id !== formId) {
          return form;
        }

        return {
          ...form,
          versions: form.versions.map((version) => {
            if (version.id === versionId) {
              return {
                ...version,
                status: VersionStatus.Published,
              };
            }

            if (version.status === VersionStatus.Published) {
              return {
                ...version,
                status: VersionStatus.Archived,
              };
            }

            return version;
          }),
        };
      }),
    })),

  addField: (formId, versionId, field) =>
    set((state) => ({
      forms: state.forms.map((form) => {
        if (form.id !== formId) {
          return form;
        }

        return {
          ...form,
          versions: form.versions.map((version) => {
            if (version.id !== versionId) {
              return version;
            }

            return {
              ...version,
              fields: [...version.fields, field],
            };
          }),
        };
      }),
    })),

  removeField: (formId, versionId, fieldId) =>
    set((state) => ({
      forms: state.forms.map((form) => {
        if (form.id !== formId) {
          return form;
        }

        return {
          ...form,
          versions: form.versions.map((version) => {
            if (version.id !== versionId) {
              return version;
            }

            return {
              ...version,
              fields: version.fields.filter((field) => field.id !== fieldId),
            };
          }),
        };
      }),
    })),
}));
