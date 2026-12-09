export type ImportMode = 'INSERT' | 'UPDATE';

export type ImportJobStatus =
  | 'PENDING'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELLED';

export type StagingRowStatus =
  | 'PENDING'
  | 'VALID'
  | 'ERROR'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELLED';

export type ImportTemplateFormat = 'xlsx' | 'csv';
export type ImportReportType = 'result' | 'error';

export type ImportRowData = Record<string, unknown>;

export interface StagingRow<TData extends ImportRowData = ImportRowData> {
  rowId: string;
  rowNumber: number;
  data: TData;
  status: StagingRowStatus;
  errors: Record<string, string>;
}

export interface ImportSummaryCounts {
  totalRows: number;
  validCount: number;
  errorCount: number;
  successCount: number;
  failedCount: number;
}

export interface ImportJobSummary {
  jobId: string;
  moduleName: string;
  mode: ImportMode;
  fileName: string;
  status: ImportJobStatus;
  summary: ImportSummaryCounts;
  createdDate: string | null;
}

export interface ImportHistoryItem extends ImportJobSummary {
  uploadedBy: string | null;
  startedAt: string | null;
  completedAt: string | null;
  resultFileUrl?: string | null;
  errorReportUrl?: string | null;
}

export interface ImportHistoryLogEntry {
  logId: string;
  timestamp: string;
  level: 'INFO' | 'WARNING' | 'ERROR';
  message: string;
  rowNumber?: number | null;
  columnName?: string | null;
}

export interface ImportHistoryDetail {
  item: ImportHistoryItem;
  logs: ImportHistoryLogEntry[];
}

export interface ImportPageParams {
  page: number;
  limit: number;
}

export interface StagingRowsParams extends ImportPageParams {
  statusFilter?: StagingRowStatus | null;
  search?: string;
}

export interface ImportHistoryParams extends ImportPageParams {
  statusFilter?: ImportJobStatus | null;
  search?: string;
}

export interface PageResult<T> {
  rows: T[];
  page: number;
  limit: number;
  totalElements: number;
  totalPages: number;
}

export interface ImportApiEnvelope<T> {
  statusCode: number;
  status: string;
  message: string;
  data: T;
}

export interface UploadToStagingResult {
  jobId: string;
  summary: ImportSummaryCounts;
  status: ImportJobStatus;
}

export interface UpdateStagingRowPayload {
  data: ImportRowData;
}

export interface UpdateStagingRowResult {
  row: StagingRow;
  summary: ImportSummaryCounts;
}

export interface ConfirmImportResult {
  jobId: string;
  status: ImportJobStatus;
  summary: ImportSummaryCounts;
  message?: string;
}

export interface ImportProgress {
  jobId: string;
  status: ImportJobStatus;
  summary: ImportSummaryCounts;
  percentage: number;
}
