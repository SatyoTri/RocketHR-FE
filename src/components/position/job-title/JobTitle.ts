export interface JobTitleDto {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  description: string;
  jobTitleGroup: string;
  jobFamilyId: string;
  contractMonth: number;

  flagIncentive: string;
  mainFunction: string;
  responsibility: string;
  criteriaPerformance: string;
  flagOvertime: number;

  jobTitleGroupName?: string;
  jobFamilyName?: string;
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
