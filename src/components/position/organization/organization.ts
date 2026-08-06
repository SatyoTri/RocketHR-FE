import { OrganizationGroup } from '../organization-group/organization-group';

// DTO Utama
export interface Organization {
  id: string;
  name: string;
  organizationLevelCode: string;

  startDate: string;
  endDate: string;

  organizationLevel: number;
  organizationSubLevel: number;
  organizationGroupId: string;
  picRecruitmentEmploymentId: string;

  organizationGroup?: OrganizationGroup;

  organizationTracking: string;
  organizationStructureName: string;
  organizationType: string;
  remark: string;
}
