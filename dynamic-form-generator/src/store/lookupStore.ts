import { create } from "zustand";
import type { Lookup } from "../types";

interface LookupStore {
  lookups: Lookup[];

  getLookup: (key: string) => Lookup | undefined;
}

export const useLookupStore = create<LookupStore>(() => ({
  lookups: [
    {
      key: "countries",
      values: [
        { value: "eg", label: "Egypt" },
        { value: "sa", label: "Saudi Arabia" },
        { value: "ae", label: "UAE" },
        { value: "us", label: "USA" },
      ],
    },
    {
      key: "departments",
      values: [
        { value: "hr", label: "HR" },
        { value: "it", label: "IT" },
        { value: "finance", label: "Finance" },
      ],
    },
  ],

  getLookup: (key) =>
    ({
      lookups: [
        {
          key: "countries",
          values: [
            { value: "eg", label: "Egypt" },
            { value: "sa", label: "Saudi Arabia" },
            { value: "ae", label: "UAE" },
            { value: "us", label: "USA" },
          ],
        },
        {
          key: "departments",
          values: [
            { value: "hr", label: "HR" },
            { value: "it", label: "IT" },
            { value: "finance", label: "Finance" },
          ],
        },
      ],
    }).lookups.find((l) => l.key === key),
}));
