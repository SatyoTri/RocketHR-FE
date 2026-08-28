import { PackageHeader } from '@/components/payroll/package-header/package-header';
import { PayrollPeriod } from '@/components/payroll/payroll-period/payroll-period';

export interface PaymentPackage {
  id?: string;
  name?: string;
  isAfterPayroll?: string;
  packageHeaderId?: string;
  payrollPeriodId?: string;
  processFlag?: number;
  extId?: string;
  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
  needSync?: boolean;
  syncDate?: string | Date;

  packageHeader?: PackageHeader;
  payrollPeriod?: PayrollPeriod;
}

export enum IsAfterPayrollType {
  PayrollProcess = '0 - Payroll Process',
  BeforePayrollProcess = '1 - Before Payroll Process',
  AfterPayrollProcess = '2 - After Payroll Process',
}
