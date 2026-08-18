export interface PayrollPeriod {
  id: string;
  createdDate?: string | Date;
  createdBy?: string;
  modifiedDate?: string | Date;
  modifiedBy?: string;
  name: string;
  code?: string;
  periodDate?: string | Date;
  remark?: string;
  isCalculateTax?: boolean;

  salaryEndMonth?: boolean;
  salaryStartDate?: string | Date;
  salaryEndDate?: string | Date;

  attendanceEndMonth?: boolean;
  attendanceStartDate?: string | Date;
  attendanceEndDate?: string | Date;

  overtimeEndMonth?: boolean;
  overtimeStartDate?: string | Date;
  overtimeEndDate?: string | Date;
}
