import { Role } from '@/components/role/role';

export interface ReportFolder {
  id?: string;
  name?: string;
  description?: string;
  parentId?: string;

  roleIds: string[];

  parent?: ReportFolder;

  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
  roles?: Role[];
}
