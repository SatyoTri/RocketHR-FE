import { ReportFolder } from './folder/report-folder';

export interface Report {
  id?: string;
  idBackup?: number;
  folderId?: string;
  name?: string;
  description?: string;
  dataSourceId?: string;
  status?: string;
  extId?: string;
  needSync?: boolean;
  syncDate?: string | Date;

  folder?: ReportFolder;

  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
}
