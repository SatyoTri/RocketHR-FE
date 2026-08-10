import { Company } from '../company/company';
import { CostCenter } from '../cost-center/cost-center';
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
  organizationGroupId: string | null;

  organizationGroup?: OrganizationGroup;

  organizationTracking: string;
  organizationStructureName: string;
  organizationType: string;
  remark: string;

  extId: string;
  companyId: string | null;
  company?: Company;
  costCenterId: string | null;
  costCenter?: CostCenter;
  organizationStructureVersion: string;
  organizationOrder: string;
  organizationParentId: string | null;

  organizationParent?: Organization;

  organizationCode: string;
  workUnit: string;
}

export enum OrganizationType {
  FLEET = 'FLEET',
  BO = 'BO',
  HO = 'HO',
  RO = 'RO',
}

export enum OrganizationLevelCode {
  SECT = 'SECT',
  DEPT = 'DEPT',
  BOD = 'BOD',
  DIV = 'DIV',
  AUC = 'AUC',
  BOC = 'BOC',
  STOFFC = 'ST-OFFC',
  HELPER = 'HELPER',
}
