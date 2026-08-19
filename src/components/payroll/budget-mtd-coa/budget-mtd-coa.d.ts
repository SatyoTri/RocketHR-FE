export interface BudgetMtdCoa {
  id?: string;
  createdDate?: string | Date;

  name: string;
  code?: string;
  coa?: string;
  keterangan?: string;

  january?: number;
  february?: number;
  march?: number;
  april?: number;
  may?: number;
  june?: number;
  july?: number;
  august?: number;
  september?: number;
  october?: number;
  november?: number;
  december?: number;
  total?: number;

  budgetYear?: string;
}
