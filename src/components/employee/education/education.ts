import { Employee } from '../Employee';

export interface AbstractBaseDto {
  id: string | null;
  createdDate: string | null;
  modifiedDate: string | null;
  createdBy: string | null;
  modifiedBy: string | null;
  extId: string | null;
  uuid: string | null;
}

export interface EducationDto extends AbstractBaseDto {
  employeeNo: number;
  employeeId: string | null;
  fullName: string | null;
  employmentId?: string | null;
  employmentName?: string | null;
  institutionName: string | null;
  educationType: string | null;
  faculty: string | null;
  major: string | null;
  country: string | null;
  stateOrProvince: string | null;
  city: string | null;
  startYear: string | null;
  startMonth: string | null;
  endYear: string | null;
  endMonth: string | null;
  gpaScale: string | null;
  gpa: string | null;
  skillAbility: string | null;
  specialization: string | null;
  certificationNo: string | null;
  certificateDate: string | null;
  desertationTitle: string | null;
  bdefault: string | null;
  syncDate: string | null;
  educationCode?: string | null;
  isDefault?: boolean;
}

export enum EducationType {
  SD = 'SD',
  SMP = 'SMP',
  SMA = 'SMA',
  SMU = 'SMU',
  SMK = 'SMK',
  D1 = 'D1',
  D2 = 'D2',
  D3 = 'D3',
  D4 = 'D4',
  S1 = 'S1',
  S2 = 'S2',
  S3 = 'S3',
}
