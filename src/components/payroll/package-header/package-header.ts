import { Company } from '@/components/position/company/company';

export interface PackageHeader {
  id?: string;
  name?: string;
  companyId?: string;
  isSeverenceType?: boolean;
  paymentStartDate?: string | Date;
  startDate?: string | Date;
  endDate?: string | Date;
  salarySlipName?: string;
  runJamsostek?: boolean;
  payrollCodeId?: string;
  extId?: string;
  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  company?: Company;
}
