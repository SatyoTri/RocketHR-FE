import { Employment } from "../employment/employment";

export interface History {
  id: string;
  createdDate?: string | null;
  createdBy?: string | null;
  modifiedDate?: string | null;
  modifiedBy?: string | null;
  
  columnName?: string | null;
  action?: string | null;
  oldValue?: string | null;
  newValue?: string | null;
  
  parentId?: string | null;
  entityId?: string | null;
  employment: Employment;
}