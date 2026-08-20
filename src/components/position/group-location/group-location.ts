export interface GroupLocation {
  id?: string | null;
  name: string | null;
  description: string | null;
  groupLevel: string | null;
  code: string | null;
  groupLocationParentId: string | null;
  groupLocationParent?: GroupLocation;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;
}
