export interface CostCenter {
  id: string;
  createdDate?: string | Date;
  name: string;
  code: string;
  displayOrder?: number;
  showOnReport?: boolean;
}
