import { PayrollPeriod } from '@/components/payroll/payroll-period/payroll-period';
import { Employment } from '../employment';
import { PackageHeader } from '@/components/payroll/package-header/package-header';

export interface InterfaceDTO {
  id?: string;
  employmentId?: string;
  startDate?: string | Date;
  endDate?: string | Date;
  index1?: number;
  index2?: number;
  index3?: number;
  index4?: number;
  indexValueTotal?: number;
  overtimeHour?: number;
  totalOvertime?: number;
  totalOvertimeIndex?: number;
  totalOvertimeMeal?: number;
  totalWorkMonth?: number;
  totalWorkMonthWorkDay?: number;
  totalNoWorkAttend?: number;
  totalNoWorkAttendWorkDay?: number;
  totalNoWorkAttendBefore?: number;
  totalNoWorkAttendWorkDayBefore?: number;
  paymentStartDate?: string | Date;
  payrollName?: string;
  extId?: string;
  totalWorkMonthBefore?: number;
  actualWorkAttendBefore?: number;
  actualWorkAttend?: number;
  payrollPeriodId?: string;
  packageHeaderId?: string;
  overtimeInIndex?: number;
  overtimeOutIndex?: number;
  overtimeIndexAdjustment?: number;
  mealOvertimeAdjustment?: number;
  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
  needSync?: boolean;
  syncDate?: string | Date;
  resultSync?: string;

  employment?: Employment;
  payrollPeriod?: PayrollPeriod;
  packageHeader?: PackageHeader;
}
