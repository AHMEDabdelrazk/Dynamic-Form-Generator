import { create } from "zustand";
import { v4 as uuid } from "uuid";

import type { Submission } from "../types";

interface SubmissionStore {
  submissions: Submission[];

  submit: (
    formId: string,
    versionId: string,
    values: Record<string, unknown>,
  ) => void;
}

export const useSubmissionStore = create<SubmissionStore>((set) => ({
  submissions: [],

  submit: (formId, versionId, values) =>
    set((state) => ({
      submissions: [
        ...state.submissions,
        {
          id: uuid(),
          formId,
          versionId,
          submittedAt: new Date().toISOString(),

          answers: Object.entries(values).map(([key, value]) => ({
            fieldName: key,
            value,
          })),
        },
      ],
    })),
}));
