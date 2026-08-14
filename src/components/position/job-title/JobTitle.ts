export interface JobTitleDto {
  id: string | null;
  name: string | null;
  startDate: string | null;
  endDate: string | null;
  description: string | null;
  jobTitleGroup: string | null;
  jobFamilyId: string | null;
  contractMonth: number;

  flagIncentive: string | null;
  mainFunction: string | null;
  responsibility: string | null;
  criteriaPerformance: string | null;
  flagOvertime: number;

  jobTitleGroupName?: string | null;
  jobFamilyName?: string | null;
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
