export interface Sla {
  id?: string;
  name?: string;
  code?: string;
  positionLevel?: string;
  manpowerLevel?: string;
  sla?: number;
  slaExtend?: number;
  sequence?: number;
  positionLevelDescription?: string;
  recordType?: string;
  codeNew?: string;
  isEligbleAttendance?: boolean;
}

export enum RecordType {
  ASSIGNMENT = 'Assignment',
  RECRUITMENT = 'Recruitment',
  MPP = 'MPP',
}
