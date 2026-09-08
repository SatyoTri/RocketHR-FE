import { HAPayrollElement } from '@/components/payroll/payroll-element/payroll-element';
import { YearToDateHeader } from '../year-to-date-header';

export interface YearToDateDetail {
  id?: string;
  idBackup?: number;
  name?: string;
  payrollElementId?: string;
  elementType?: string;
  elementValueResult?: number;
  isNet?: boolean;
  remark?: string;
  tax?: string;
  sptComponentGroup?: string;
  ytdHeaderId?: string;
  extId?: string;
  needSync?: boolean;
  syncDate?: string | Date;

  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;

  ytdHeader?: YearToDateHeader;
  payrollElement?: HAPayrollElement;
}
