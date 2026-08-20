import { JobTitleDto } from '@/components/position/job-title/JobTitle';
import { MPP } from '@/components/position/mpp/mpp';
import { Organization } from '@/components/position/organization/organization';
import { Sla } from '@/components/position/sla/sla';
import { Company } from './company/company';

export interface Grade {
  id: string | null;
  name: string | null;
}
export interface Position {
  id: string | null;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;

  startDate?: string | null;
  endDate?: string | null;
  name: string | null;

  organizationId: string | null;
  companyId: string | null;
  jobTitleId: string | null;
  positionLevelId: string | null;
  mppId: string | null;
  parentPositionId: string | null;
  fromGradeId: string | null;
  toGradeId: string | null;

  code?: string | null;
  organizationType?: string | null;
  remark?: string | null;
  positionJobDescription?: string | null;
  letterNo?: string | null;

  isPositionUsed?: boolean;
  isCommission?: boolean;

  fromGrade?: Grade;
  toGrade?: Grade;
  organization?: Organization;
  jobTitle?: JobTitleDto;
  parentPosition?: Position;
  mpp?: MPP;
  positionLevel?: Sla;
  company?: Company;
}
