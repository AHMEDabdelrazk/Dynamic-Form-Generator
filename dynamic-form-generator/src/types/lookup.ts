export interface LookupItem {
  id: string;
  value: string;
  label: string;
  order: number;
  isActive: boolean;
  parentValue?: string;
}

export interface LookupTable {
  id: string;
  name: string;
  code: string;
  description?: string;
  items: LookupItem[];
}