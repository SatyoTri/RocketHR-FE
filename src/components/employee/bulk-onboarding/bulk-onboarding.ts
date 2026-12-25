import type { StatusBadgeVariant } from '@/components/~global/StatusBadge.vue';
import type { StepIndicatorItem } from '@/components/~global/StepIndicator.vue';

export type BulkTemplateFormat = 'xlsx' | 'csv';
export type BulkOnboardingTabId = 'workspace' | 'history';

export interface BulkRow {
  id: string;
  rowNumber: number;
  status: string;
  errorMessage?: string | null;
  fullName?: string;
  gender?: string;
  birthPlace?: string;
  birthDate?: string;
  religion?: string;
  maritalStatus?: string;
  mobilePhone?: string;
  personalEmail?: string;
  officeEmail?: string;
  nik?: string;
  noKk?: string;
  npwp?: string;
  employeeNo?: string;
  companyCode?: string;
  employeeStatus?: string;
  hireDate?: string;
  contractStart?: string;
  contractEnd?: string;
  probationEnd?: string;
  letterNo?: string;
  positionCode?: string;
  gradeName?: string;
  workLocationCode?: string;
  attendanceGroupCode?: string;
  payrollPeriodCode?: string;
  bankCode?: string;
  bankAccount?: string;
  accountName?: string;
  taxStatus?: string;
  createEssAccount?: boolean;
  essUsername?: string;
  createdEmployeeId?: string;
  createdEmployeeNo?: string;
  createdAssignmentNo?: string;
}

export interface BulkJob {
  id: string;
  fileName: string;
  status: string;
  totalRows: number;
  validRows: number;
  invalidRows: number;
  committedRows: number;
  failedRows: number;
  errorSummary?: string | null;
  rows?: BulkRow[];
}

export const DEFAULT_ESS_PASSWORD = 'RocketHR@2026!';

export const BULK_ONBOARDING_STEPS: StepIndicatorItem[] = [
  { step: 1, title: '01 Upload', subtitle: 'Unggah .xlsx / .csv' },
  {
    step: 2,
    title: '02 Validasi & Perbaikan',
    subtitle: 'Cek & edit baris invalid',
  },
  { step: 3, title: '03 Summary', subtitle: 'Hasil migrasi karyawan' },
];

export const getBulkStatusVariant = (status: string): StatusBadgeVariant => {
  if (status === 'VALID' || status === 'COMMITTED' || status === 'COMPLETED') {
    return 'success';
  }
  if (status === 'INVALID' || status === 'FAILED') {
    return 'danger';
  }
  return 'brand';
};
