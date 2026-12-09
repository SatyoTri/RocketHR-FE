import type { ImportMode, StagingRow } from '@/types/import/import.types';

export type ImportWizardStep = 1 | 2 | 3;

export type StagingFilterMode = 'ERROR' | 'ALL' | 'VALID';

export type ImportColumnInputType =
  | 'text'
  | 'number'
  | 'date'
  | 'boolean'
  | 'select';

export interface ImportSelectOption {
  label: string;
  value: string | number;
}

export interface ImportColumnConfig {
  label?: string;
  width?: string;
  sortable?: boolean;
  type?: ImportColumnInputType;
  options?: ImportSelectOption[];
  placeholder?: string;
  formatter?: (value: unknown, row: StagingRow) => string;
}

export interface ImportStepItem {
  step: ImportWizardStep;
  code: string;
  title: string;
  subtitle: string;
}

export interface DataImportConfig {
  moduleName: string;
  title: string;
  subtitle?: string;
  infoTitle?: string;
  infoDescription: string;
  stagingNoticeTitle?: string;
  stagingNoticeDescription?: string;
  uploadTitle?: string;
  uploadSubtitle?: string;
  acceptedExtensions?: string[];
  maxFileSizeMb?: number;
  enableModeSelection?: boolean;
  defaultMode?: ImportMode;
  columns?: Record<string, ImportColumnConfig>;
  columnOrder?: string[];
  confirmDialogTitle?: string;
  confirmDialogMessage?: string;
  templateFilePrefix?: string;
  steps?: ImportStepItem[];
}

export const DEFAULT_IMPORT_STEPS: ImportStepItem[] = [
  {
    step: 1,
    code: '01',
    title: 'Upload',
    subtitle: 'Unggah file (.xlsx / .csv)',
  },
  {
    step: 2,
    code: '02',
    title: 'Perbaikan',
    subtitle: 'Review validasi & koreksi langsung',
  },
  {
    step: 3,
    code: '03',
    title: 'Summary',
    subtitle: 'Simpan ke database & laporan akhir',
  },
];

export function formatImportColumnLabel(
  key: string,
  columns?: Record<string, ImportColumnConfig>
): string {
  const configuredLabel = columns?.[key]?.label;
  if (configuredLabel) return configuredLabel;

  return key
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function formatImportCellValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return '';
  if (value instanceof Date) return value.toLocaleDateString('id-ID');
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

export function formatImportStatus(status: string): string {
  return status
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function formatImportDateTime(value: string | null | undefined): string {
  if (!value) return '-';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '-'
    : date.toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
}
