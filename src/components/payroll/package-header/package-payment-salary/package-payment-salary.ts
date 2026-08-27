import { Company } from '@/components/position/company/company';
import { PayrollPeriod } from '../../payroll-period/payroll-period';
import { PackageHeader } from '../package-header';

export interface PackagePaymentSalary {
  id?: string;
  name?: string;
  companyId?: string;
  payrollPeriodId?: string;
  packageHeaderId?: string;
  description?: string;
  numberEmployee?: number;
  paymentAmount?: number;
  period?: string | Date;
  letterNo?: string;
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
  company?: Company;
}
