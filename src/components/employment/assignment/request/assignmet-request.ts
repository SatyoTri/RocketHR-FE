import { Grade, Position } from '@/components/position/position';
import { WorkLocation } from '@/components/position/work-location/work-location';
import { Employment } from '../../employment';
import { AttendanceGroup } from '@/components/position/attendance-group/attendance-group';

export interface AssignmentRequest {
  id: string;
  createdDate?: string | null;
  createdBy?: string | null;
  modifiedDate?: string | null;
  modifiedBy?: string | null;

  companyId?: string | null;
  payrollNameExtId?: string | null;

  requestNo?: string | null;
  requestDate?: string | Date | null;
  remark?: string | null;
  actionRequest?: string | null;

  employmentId?: string | null;
  assignmentId?: string | null;
  name?: string | null;
  needSync?: boolean;

  positionId?: string | null;
  position?: Position;

  gradeId?: string | null;
  grade?: Grade;

  startDate?: string | Date | null;
  endDate?: string | Date | null;

  locationId?: string | null;
  location?: WorkLocation;

  homeBaseId?: string | null;
  homeBase?: WorkLocation;

  companyOfficeId?: string | null;
  companyOffice?: WorkLocation;

  type?: string | null;
  status?: string | null;
  employeeStatus?: string | null;

  employmentIndirectToId?: string | null;
  employmentDirectToId?: string | null;

  employmentDirectTo?: Employment;
  employmentIndirectTo?: Employment;

  primaryFlag?: boolean;
  employment?: Employment;

  directEmployeeName?: string | null;

  attendanceGroupId?: string | null;
  attendanceGroup?: AttendanceGroup;

  programType?: string | null;
  batchProgram?: string | null;

  endPeriod?: string | Date | null;

  // =========================================================
  // Change (chg_*) fields
  // =========================================================
  chgMutationType?: string | null;
  chgResignCode?: string | null;
  chgResignReason?: string | null;

  chgPositionId?: string | null;
  chgPosition?: Position;

  chgGradeId?: string | null;
  chgGrade?: Grade;

  chgStartDate?: string | Date | null;
  chgEndDate?: string | Date | null;

  chgLocationId?: string | null;
  chgLocation?: WorkLocation;

  chgHomeBaseId?: string | null;
  chgHomeBase?: WorkLocation;

  chgCompanyOfficeId?: string | null;
  chgCompanyOffice?: WorkLocation;

  chgType?: string | null;
  chgStatus?: string | null;
  chgEmployeeStatus?: string | null;

  chgEmploymentDirectToId?: string | null;
  chgEmploymentDirectTo?: Employment;

  chgPrimaryFlag?: boolean;
  chgDirectEmployeeName?: string | null;

  chgAttendanceGroupId?: string | null;
  chgAttendanceGroup?: AttendanceGroup;

  chgProgramType?: string | null;
  chgBatchProgram?: string | null;

  chgEndPeriod?: string | Date | null;

  chgCompanyId?: string | null;
  chgEmploymentIndirectToId?: string | null;
  chgPayrollNameExtId?: string | null;
  chgSubtituteFor?: string | null;

  // =========================================================
  // MPP & Approval fields
  // =========================================================
  mpp?: number | null;
  mpe?: number | null;
  mppDiff?: number | null;
  mppPending?: number | null;
  mppId?: string | null;
  isBypassApproval?: boolean;
  letterNumber?: string | null;

  // =========================================================
  // Previous & New Assignment Information
  // =========================================================
  previousAssignment?: string | null;
  newAssignment?: string | null;

  previousPosition?: string | null;
  newPosition?: string | null;

  previousWorkUnit?: string | null;
  newWorkUnit?: string | null;

  previousDivisionRegion?: string | null;
  newDivisionRegion?: string | null;

  previousJobGrade?: string | null;
  newJobGrade?: string | null;

  previousDirectSupervisor?: string | null;
  newDirectSupervisor?: string | null;

  previousWorkingUnit?: string | null;
  newWorkingUnit?: string | null;

  previousAssignmentStatus?: string | null;
  newAssignmentStatus?: string | null;

  previousEmploymentStatus?: string | null;
  newEmploymentStatus?: string | null;

  previousHomebase?: string | null;
  newHomebase?: string | null;

  previousCompanyOffice?: string | null;
  newCompanyOffice?: string | null;
}
