import { JobTitleGroup } from '../job-title-group/job-title-group';

export interface JobTitleDto {
  id: string | null;
  code: string | null;
  name: string | null;
  startDate: string | null;
  endDate: string | null;
  description: string | null;
  jobTitleGroup: string | null;
  jobTitleGroups?: JobTitleGroup;
  jobFamilyId: string | null;
  contractMonth: number;

  flagIncentive: string | null;
  mainFunction: string | null;
  responsibility: string | null;
  criteriaPerformance: string | null;
  flagOvertime: number | null;

  // Existing Relational Names
  jobTitleGroupName?: string | null;
  jobFamilyName?: string | null;

  // ==========================================
  // NEW COLUMNS ADDED
  // ==========================================
  submittedByPositionId: string | null;
  approvedByPositionId: string | null;
  letterNo: string | null;
  letterNoIi: string | null;
  revisionNo: string | null;
  jobNo: string | null;
  jobTitleParentId: string | null;
  organizationId: string | null;
  subordinateType: string | null;
  isSales: boolean | null;
  isField: boolean | null;
  toGradeId: string | null;
  fromGradeId: string | null;
  internalSide: string | null;
  internalInteractionActivity: string | null;
  internalFrequency: string | null;
  externalSide: string | null;
  externalInteractionActivity: string | null;
  externalFrequency: string | null;
  competence: string | null;
  education: string | null;
  workExperiences: string | null;

  // ==========================================
  // NEW RELATIONAL NAMES (Opsional untuk Display di Frontend)
  // ==========================================
  submittedByPositionName?: string | null;
  submittedByPositionCode?: string | null;
  approvedByPositionName?: string | null;
  approvedByPositionCode?: string | null;
  jobTitleParentName?: string | null;
  organizationName?: string | null;
  organizationCode?: string | null;
  toGradeName?: string | null;
  fromGradeName?: string | null;
  createdDate?: string;
  createdBy?: string;
  modifiedBy?: string;
  modifiedDate?: string;
}

export enum FlagIncentiveType {
  INCENTIVE = 'Incentive',
  NONT_INCENTIVE = 'Non Incentive',
}

export enum ResponsibilityType {
  PENUH = 'Penuh',
  SEBAGIAN = 'Sebagian',
  SUPPORT = 'Support',
}

export enum SubordinateType {
  NONE = 'None',
  MANAJERIAL = 'Manajerial',
  ADMINISTRATIF = 'Administratif',
  ANALISIS = 'Analisis',
}

export enum FlagOvertime {
  O = 0,
  I = 1,
  II = 2,
}
