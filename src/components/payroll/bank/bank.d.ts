export interface Bank {
  id: string | null;
  createdDate?: string | Date;
  createdBy?: string | null;
  modifiedDate?: string | Date;
  modifiedBy?: string | null;

  bankCode: string | null;
  name: string | null;
  fullName?: string | null;
  shortCode?: string | null;
  description?: string | null;
  payrollCode?: string | null;
}
