import { Company } from '@/components/position/company/company';
import {
  HAPayrollElement,
  PayrollInformation,
} from '../../payroll-element/payroll-element';
import { PackageHeader } from '../package-header';

export interface PackageItem {
  id?: string;
  name?: string;
  // companyId?: string;
  payrollElementId?: string;
  packageHeaderId?: string;
  extId?: string;
  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
  needSync?: boolean;
  syncDate?: string | Date;

  payrollElement?: HAPayrollElement;
  packageHeader?: PackageHeader;
  // company?: Company;
}
