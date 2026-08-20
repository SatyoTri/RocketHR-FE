import { Company } from '@/components/position/company/company';
import { Grade, Position } from '@/components/position/position';
import { WorkLocation } from '@/components/position/work-location/work-location';
import { Employment } from '../employment';
import { AttendanceGroup } from '@/components/position/attendance-group/attendance-group';

export interface Assignment {
  id?: string;

  companyId?: string;
  positionId?: string;
  gradeId?: string;

  startDate?: string;
  endDate?: string;

  locationId?: string;
  homeBaseId?: string;
  companyOfficeId?: string;

  type?: string; //enum
  status?: string; //enum
  employeeStatus?: string; //enum
  name?: string;

  employmentId?: string;
  employmentDirectToId?: string;
  employmentIndirectToId?: string;

  primaryFlag?: boolean;

  attendanceGroupId?: string;

  programType?: string; // enum

  endPeriod?: string;

  payrollNameExtId?: string;
  letterNumber?: string;
  batchProgram?: string;

  directEmployeeName?: string;

  company?: Company;
  position?: Position;
  grade?: Grade;

  location?: WorkLocation;
  homeBase?: WorkLocation;
  companyOffice?: WorkLocation;

  employment?: Employment;
  employmentDirectTo?: Employment;
  employmentIndirectTo?: Employment;

  attendanceGroup?: AttendanceGroup;
}
