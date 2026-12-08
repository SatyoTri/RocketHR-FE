import { Company } from '../company/company';
import { CostCenter } from '../cost-center/cost-center';
import { OrganizationGroup } from '../organization-group/organization-group';

// DTO Utama
export interface Organization {
  id: string | null;
  name: string | null;
  organizationLevelCode: string | null;

  startDate: string | null;
  endDate: string | null;

  organizationLevel: number;
  organizationSubLevel: number;
  organizationGroupId: string | null;

  organizationGroup?: OrganizationGroup;

  organizationTracking: string | null;
  organizationStructureName: string | null;
  organizationType: string | null;
  remark: string | null;

  extId: string | null;
  companyId: string | null;
  company?: Company;
  costCenterId: string | null;
  costCenter?: CostCenter;
  organizationStructureVersion: string | null;
  organizationOrder: string | null;
  organizationParentId: string | null | null;

  organizationParent?: Organization;

  organizationCode: string | null;
  workUnit: string | null;

  isNeck: boolean | null;
  isSolidLine: boolean | null;
  isActive: boolean | null;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;
}

export interface OrganizationTreeNode {
  id: string;
  code?: string | null;
  organizationCode?: string | null;
  name: string;
  level: number | null;
  parentId: string | null;
  depth: number;
  isNeck?: boolean | null;
  isSolidLine?: boolean | null;
  companyId?: string | null;
  children: OrganizationTreeNode[];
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
