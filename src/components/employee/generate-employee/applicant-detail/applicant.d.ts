import { Grade, Position } from '@/components/position/position';
import { ApplicantNotGenerated } from '../ApplicantNotGenerated';
import { WorkLocation } from '@/components/position/work-location/work-location';
import { AttendanceGroup } from '@/components/position/attendance-group/attendance-group';
import { Employment } from '@/components/employment/employment';
import { Company } from '@/components/position/company/company';

export interface FkpRequest {
  id?: string;
  requestNo?: string;
  requestDate?: string;
  remark?: string;
  genderId?: string;
  requestEmploymentId?: string;
  employmentId?: string;
  recruitmentPicEmploymentId?: string;
  categoryId?: string;
  positionId?: string;
  positionLevelId?: string;
  mppId?: string;
  nbrNeed?: number;
  jobdescr?: string;
  educationId?: string;
  minAge?: number;
  maxAge?: number;
  experience?: number;
  skill?: string;
  jobLevelId?: number;
  cityId?: string;
  additionalReasonType?: string;
  type?: string;
  mppFinal?: number;
  mpeFinal?: number;
  mppAvailable?: number;
  status?: string;
  slaTargetDays?: number;
  fulfillDate?: string;
  closedDate?: string;
  needSync?: boolean;

  position: Position;
}

export interface ApplicantDetail {
  id?: string;
  idBackup?: number;
  fkpRequestIdBackup?: number;
  applicantIdBackup?: number;
  sequenceNo?: number;
  transactionStatus?: string;
  offeringLetterNo?: string;
  transactionDate?: string;
  hireDate?: string;
  remark?: string;
  extId?: string;
  uuid?: string;
  syncDate?: string;
  needSync?: boolean;
  resultSync?: string;

  applicantId?: string;
  fkpRequestId?: string;

  createdBy?: string;
  createdDate?: string;
  modifiedBy?: string;
  modifiedDate?: string;

  applicant?: ApplicantNotGenerated;
  fkpRequest?: FkpRequest;
  directSpvId?: string;
  directSpvName?: string;
  workLocationId?: string;
  homeBaseLocationId?: string;
  employeeStatus: string;
  effectiveDate?: string | number | Date;
  startDateContract?: string | number | Date;
  endDateContract?: string | number | Date;
  endDateProbationDate?: string | number | Date;
  officialEndDate?: string | number | Date;
  companyOsId?: string;
  bankAccountNo?: string;
  salary?: number | string;
  remarkSalary?: string;
  companyId?: string;
  positionId?: string;
  attendanceGroupId?: string;
  indirectSpvId?: string;
  companyOfficeId?: string;
  gradeId?: string;
  recruitmentPlacement?: string;
  bankAccountName?: string;
  taxstatus?: string;

  workLocation?: WorkLocation;
  homeBaseLocation?: WorkLocation;
  position?: Position;
  AttendanceGroup?: AttendanceGroup;
  IndirectSpv?: Employment;
  CompanyOffice?: WorkLocation;
  grade?: Grade;
  Company?: Company;
  companyOs?: Company;
}

export interface GenerateEmployeeRequest {
  employeeStatus: string;
  effectiveDate?: string | number | Date;
  startDateContract?: string | number | Date;
  endDateContract?: string | number | Date;
  endDateProbationDate?: string | number | Date;
  officialEndDate?: string | number | Date;
  companyOsId?: string;
  offeringLetterNo?: string;
  remark?: string;
  directSpvId?: string;
  directSpvName?: string;
  workLocationId?: string;
  homeBaseLocationId?: string;
  bankAccountNo?: string;
  salary?: number | string;
  remarkSalary?: string;
  companyId?: string;
  positionId?: string;
  attendanceGroupId?: string;
  indirectSpvId?: string;
  companyOfficeId?: string;
  gradeId?: string;
  recruitmentPlacement?: string;
  bankAccountName?: string;
  taxstatus?: string;
}

export interface GenerateEmployeeResponse {
  employeeNo: string;
  employeeId: string;
  employmentId: string;
}
