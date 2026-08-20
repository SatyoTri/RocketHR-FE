export interface Sla {
  id?: string | null;
  name?: string | null;
  code?: string | null;
  positionLevel?: string | null;
  manpowerLevel?: string | null;
  sla?: number;
  slaExtend?: number;
  sequence?: number;
  positionLevelDescription?: string | null;
  recordType?: string | null;
  codeNew?: string | null;
  isEligbleAttendance?: boolean;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;
}

export enum RecordType {
  ASSIGNMENT = 'Assignment',
  RECRUITMENT = 'Recruitment',
  MPP = 'MPP',
}
