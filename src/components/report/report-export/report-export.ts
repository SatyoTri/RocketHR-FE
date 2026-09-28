export interface ExportReport {
  reportId: string;
  status: string;
  downloadUrl?: string | null;
  errorMessage?: string | null;
  completedAt: string;
  createdAt: string;
}
