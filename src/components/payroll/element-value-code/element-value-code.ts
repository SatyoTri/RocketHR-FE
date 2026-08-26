import { BranchClass } from '@/components/position/branch-class/branch-class';
import { WorkLocation } from '@/components/position/work-location/work-location';
import { Grade } from '../grade/grade';
import { JobTitleDto } from '@/components/position/job-title/JobTitle';
import { Organization } from '@/components/position/organization/organization';
import { Position } from '@/components/position/position';
import {
  HAPayrollElement,
  PayrollElementType,
} from '../payroll-element/payroll-element';

export interface ElementValueCode {
  id?: string;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;

  name?: string;
  recordType?: string;
  payrollElementId?: string;
  componentValue?: number | null;
  positionLevel?: string;
  assignmentType?: string;
  employeeStatus?: string;
  excludeEmployeeStatus?: string;
  religion?: string;
  maritalStatus?: string;
  lengthOfService?: number;
  lengthOfServiceGroup?: number;

  branchClassId?: string;
  companyOfficeId?: string;
  homeBaseId?: string;
  gradeId?: string;
  jobTitleId?: string;
  organizationId?: string;
  positionId?: string;
  workLocationId?: string;

  startDate?: string;
  endDate?: string;

  segment1?: string;
  segment2?: string;

  branchClass?: BranchClass;
  companyOffice?: WorkLocation;
  homeBase?: WorkLocation;
  grade?: Grade;
  jobTitle?: JobTitleDto;
  organization?: Organization;
  position?: Position;
  workLocation?: WorkLocation;
  payrollElement?: HAPayrollElement;
}

export enum AssignmentType {
  SHORT_TERM = 'Short Term',
  LONG_TERM = 'Long Term',
  NON = 'None',
}

export enum Religion {
  BUDDHA = 'Buddha',
  KATOLIK = 'Katolik',
  HINDU = 'Hindu',
  ISLAM = 'Islam',
  KRISTEN = 'Kristen',
  OTHERS = 'Others',
  NONE = 'None',
}

export enum MaritalStatus {
  MARRIED = 'Married',
  UNMARRIED = 'Unmarried',
  WIDOW_FEMALE = 'Widow (Female)',
  WIDOWER_MALE = 'Widower (Male)',
}

export enum RecordType {
  BENEFIT = 'Benefit',
  PAYROLL = 'Payroll',
}
