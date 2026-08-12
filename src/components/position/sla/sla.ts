export interface Sla {
  id?: string; // Bawaan dari AbstractEntityUUID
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
