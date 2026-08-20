export interface CostCenter {
  id?: string | null;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;

  name: string | null;
  code: string | null;
  displayOrder?: number;
  showOnReport?: boolean;
}
