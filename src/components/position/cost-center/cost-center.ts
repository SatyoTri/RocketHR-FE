export interface CostCenter {
  id?: string | null;
  createdDate?: string | Date;
  name: string | null;
  code: string | null;
  displayOrder?: number;
  showOnReport?: boolean;
}
