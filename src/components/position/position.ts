import { JobTitleDto } from '@/components/position/job-title/JobTitle';
import { MPP } from '@/components/position/mpp/mpp';
import { Organization } from '@/components/position/organization/organization';
import { Sla } from '@/components/position/sla/sla';
import { Company } from './company/company';

export interface Grade {
  id: string;
  name: string;
}
export interface Position {
  id: string;
  createdDate?: string;

  startDate?: string;
  endDate?: string;
  name: string;

  organizationId: string | null;
  companyId: string | null;
  jobTitleId: string | null;
  positionLevelId: string | null;
  mppId: string | null;
  parentPositionId: string | null;
  fromGradeId: string | null;
  toGradeId: string | null;

  code?: string;
  organizationType?: string;
  remark?: string;
  positionJobDescription?: string;
  letterNo?: string;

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
