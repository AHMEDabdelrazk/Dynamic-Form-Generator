export interface SubmissionAnswer {
  fieldName: string;
  value: unknown;
}

export interface Submission {
  id: string;
  formId: string;
  versionId: string;
  submittedAt: string;
  answers: SubmissionAnswer[];
}