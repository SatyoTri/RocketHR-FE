export interface HAPayrollElement {
  id?: string | null;
  createdDate?: string | Date;
  createdBy?: string | null;
  modifiedDate?: string | Date;
  modifiedBy?: string | null;

  name: string | null;
  code?: string | null;
  elementGroup?: string | null;
  noCoa?: string | null;
  displayOnJournal?: boolean;
  coaReportGroupName?: string | null;
  coaReportGroupName2?: string | null;

  elementType?: ElementType | null;
  tax?: TaxType | null;

  isNet?: boolean;

  payrollElement?: PayrollElementType | null;

  startDate?: string | Date;
  endDate?: string | Date;
  processSequenceId?: number;
  processSequenceIdReport?: number;
  displayOnMonthlyReport?: boolean;
  displayOnPayslip?: boolean;
  isFixedAllowance?: boolean;
  isSeverance?: boolean;
  isUangPisah?: boolean;

  insentiveType?: InsentiveType | null;
  flagPayrollPayment?: FlagPayrollPayment | null;

  elementValue?: number;
  isValue?: boolean;
  isRecurring?: boolean;
  isEndDate?: boolean;
  isProrate?: boolean;
  isPaythrough?: boolean;
  sptComponentGroup?: string | null;
  showOnLetter?: boolean;

  payrollInformation?: PayrollInformation | null;

  isBpjsKesComponent?: boolean;
  isBpjsTkJpComponent?: boolean;
  remark?: string | null;
  extId?: string | null;
  needSync?: boolean;
  syncDate?: string | Date;
}

export const enum ElementType {
  Allowance = 'ALLOWANCE',
  Deduction = 'DEDUCTION',
  Benefit = 'BENEFIT',
}

export const enum TaxType {
  Tax = 'TAX',
  Net = 'NON_TAX',
  OtherPtkp = 'OTHER_PTKP',
}

export const enum PayrollElementType {
  Regular = 'REGULAR',
  Irregular = 'IRREGULAR',
}

export const enum InsentiveType {
  None = 'NONE',
  StandardCost = 'STANDAR_COST',
  NonStandarCost = 'NON_STANDAR_COST',
}

export const enum FlagPayrollPayment {
  None = 'NONE',
  Payroll = 'PAYROLL',
  NonPayroll = 'NON_PAYROLL',
  Both = 'BOTH',
}

export const enum PayrollInformation {
  Value1 = 'VALUE_1',
  Value2 = 'VALUE_2',
  Value3 = 'VALUE_3',
  Value4 = 'VALUE_4',
  Value5 = 'VALUE_5',
  Value6 = 'VALUE_6',
  Value7 = 'VALUE_7',
  Value8 = 'VALUE_8',
  Value9 = 'VALUE_9',
  Value10 = 'VALUE_10',
}
