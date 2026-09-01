import { Employment } from '@/components/employment/employment';
import { Position } from '../position';

export interface FkpHeader {
  id?: string;
  type?: string;
  requestEmploymentIdBackup?: number;
  employmentIdBackup?: number;
  categoryIdBackup?: number;
  requestNo?: string;
  requestDate?: string | Date;
  remark?: string;
  positionIdBackup?: number;
  positionLevelIdBackup?: number;
  mppIdBackup?: number;
  nbrNeed?: number;
  fulfillDate?: string | Date;
  closedDate?: string | Date;
  closedByKarirpad?: boolean;
  jobdescr?: string;
  educationIdBackup?: number;
  minAge?: number;
  maxAge?: number;
  genderId?: Gender;
  experience?: number;
  skill?: string;
  jobLevelIdBackup?: number;
  cityIdBackup?: number;
  additionalReasonType?: AdditionalReasonType;
  mppFinal?: number;
  mpeFinal?: number;
  mppAvailable?: number;
  status?: FkpStatus;
  slaTargetDays?: number;
  recruitmentPicEmploymentIdBackup?: number;
  needSyncKarirpad?: boolean;
  extId?: string;
  createdBy?: string;
  createdDate?: string | Date;
  modifiedBy?: string;
  modifiedDate?: string | Date;
  uuid?: string;
  needSync?: boolean;
  syncDate?: string | Date;
  resultSync?: string;
  cityId?: string;
  mppId?: string;
  categoryId?: string;
  requestEmploymentId?: string;
  recruitmentPicEmploymentId?: string;
  employmentId?: string;
  positionLevelId?: string;
  educationId?: string;
  positionId?: string;
  jobLevelId?: string;
  odAssigneDate?: string | Date;
  toEmployeeStatus?: ToEmployeeStatus;
  totalMppNow?: number;
  totalExistingNow?: number;

  requestEmployment?: Employment;
  position?: Position;

  recruitmentPicEmployment?: Employment;
  closeRemark?: string;
  education?: IrcEducation;
}

export interface IrcEducation {
  id: string;
  descr: string;
}

export enum AdditionalReasonType {
  SuitableAdditionForMPP = 'Suitable Addition for MPP',
  EmployeeSwitchingMutationPromotion = 'Employee Switching (Mutation / Promotion)',
  Resign = 'Resign',
  Pension = 'Pension',
  Other = 'Other',
}

export enum FkpStatus {
  None = 'None',
  Open = 'Open',
  Closed = 'Closed',
}

export enum ToEmployeeStatus {
  Kontrak = 'Kontrak MTF',
  Probation = 'Tetap Dengan Percobaan 3 Bulan',
}

export enum Gender {
  None = 'None',
  Male = 'Male',
  Female = 'Female',
}
