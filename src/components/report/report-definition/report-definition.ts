export interface ReportDefinitionDto {
  id?: string;
  reportId?: string;
  version?: string;
  definitionJson: string;
  needSync?: boolean;
  report?: Report;
}

// DTO untuk respon saat POST (Trigger Export)
export interface ExportTriggerResponse {
  message: string;
  taskId: string;
}

// DTO untuk respon saat GET (Cek Status)
export interface ExportTaskStatus {
  id: string;
  reportName: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  downloadUrl?: string;
  errorMessage?: string;
  completedAt?: string;
}
