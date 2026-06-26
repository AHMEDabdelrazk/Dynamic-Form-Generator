import type { Field } from "./field";

export const VersionStatus = {
  Draft: "draft",
  Published: "published",
  Archived: "archived",
} as const;

export type VersionStatus = (typeof VersionStatus)[keyof typeof VersionStatus];

export interface FormVersion {
  id: string;
  versionNumber: number;
  status: VersionStatus;
  createdAt: string;
  fields: Field[];
}

export interface Form {
  id: string;
  name: string;
  code: string;
  description?: string;
  versions: FormVersion[];
}