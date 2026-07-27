import { Employee } from '../Employee';

export interface AbstractBaseDto {
  id: string;
  createdDate: string;
  modifiedDate: string;
  createdBy: string;
  modifiedBy: string;
  extId: string;
  uuid: string;
}

export interface EducationDto extends AbstractBaseDto {
  employeeNo: number;
  employeeId: string;
  fullName: string;
  institutionName: string;
  educationType: string;
  faculty: string;
  major: string;
  country: string;
  stateOrProvince: string;
  city: string;
  startYear: string;
  startMonth: string;
  endYear: string;
  endMonth: string;
  gpaScale: string;
  gpa: string;
  skillAbility: string;
  specialization: string;
  certificationNo: string;
  certificateDate: string;
  desertationTitle: string;
  bdefault: string;
  syncDate: string;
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
