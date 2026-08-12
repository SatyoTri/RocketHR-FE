export interface GroupLocation {
  id: string;
  name: string;
  description: string;
  groupLevel: string;
  code: string;
  groupLocationParentId: string | null;
  groupLocationParent?: GroupLocation;
  createdDate?: string;
}
