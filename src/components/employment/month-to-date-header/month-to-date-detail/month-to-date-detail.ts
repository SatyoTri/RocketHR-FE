import { HAPayrollElement } from '@/components/payroll/payroll-element/payroll-element';
import { MonthToDateHeader } from '../month-to-date-header';

export interface MonthToDateDetail {
  id?: string;
  idBackup?: number;
  name?: string;
  monthlyHeaderIdBackup?: number;
  elementName?: string;
  elementType?: string;
  elementGroup?: string;
  totalElementValue?: number;
  sequenceNo?: number;
  elementCoa?: string;
  parentCostCenter?: string;
  onPaySlip?: boolean;
  onReport?: boolean;
  extId?: string;
  syncDate?: string | Date;

  monthlyHeaderId?: string;
  payrollElement?: string;
  elementValue?: string;
  elementValueFull?: string;
  isNet?: boolean;
  elementId?: string;

  ytdhCompanyName?: string;
  ytdhCurrentYear?: string;
  ytdhEmployeeNo?: string;
  ytdhEmployeeName?: string;
  ytdhPositionName?: string;
  ytdhOrganizationName?: string;
  ytdhPayrollGroup?: string;
  preMtdDetailId?: string;
  payrollElementFormula?: string;
  rowNum?: number;
  elementGroupFormula?: string;
  different?: boolean;
  isDifferentType?: boolean;
  tax?: string;
  remark?: string;
  paymentStartDate?: string | Date;
  sptComponentGroupText?: string;
  sptComponentGroup?: string;
  previousElementValueResult?: string;
  isBpjsGroup?: boolean;
  effectiveDate?: string | Date;

  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;

  monthlyHeader?: MonthToDateHeader;
  element?: HAPayrollElement;
}

export enum PayrollElement {
  Regular = 'REGULAR',
  Irregular = 'IRREGULAR',
}

export enum ElementTypeMtd {
  Allowance = 'Allowance',
  Deduction = 'Deduction',
  Others = 'Others',
  Allowance_Payslip = 'Allowance Payslip',
  Deduction_Payslip = 'Deduction Payslip',
}

export enum TaxTypeMtd {
  Tax = 'Tax',
  Non_Tax = 'Non Tax',
  Other_Ptkp = 'Other Ptkp',
}
