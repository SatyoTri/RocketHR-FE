export interface CostCenter {
  id?: string | null;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;

  recordType: string | null;
  name: string | null;
  code: string | null;
  displayOrder?: number;
  showOnReport?: boolean;
}
