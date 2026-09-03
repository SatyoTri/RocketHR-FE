import { PayrollPeriod } from '@/components/payroll/payroll-period/payroll-period';
import { Employment } from '../employment';
import { PackageHeader } from '@/components/payroll/package-header/package-header';
import { HAPayrollElement } from '@/components/payroll/payroll-element/payroll-element';
import { HASettingDTO } from '@/components/setting/setting';

export interface EmployeeElement {
  id?: string;
  idBackup?: number;
  name?: string;
  employmentId?: string;
  payrollPeriodId?: string;
  packageHeaderId?: string;
  remark?: string;
  processValue?: number;
  previousValue?: number;
  previousStartDate?: string | Date;
  previousEndDate?: string | Date;
  periodDate?: string | Date;
  startDate?: string | Date;
  endDate?: string | Date;
  payrollElementId?: string;
  valueResult?: number;
  settingId?: string;
  isValid?: boolean;
  isUpload?: boolean;
  formulaCheck?: boolean;
  extId?: string;
  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
  needSync?: boolean;
  syncDate?: string | Date;

  employment?: Employment;
  payrollPeriod?: PayrollPeriod;
  packageHeader?: PackageHeader;
  payrollElement?: HAPayrollElement;
  setting?: HASettingDTO;
}
