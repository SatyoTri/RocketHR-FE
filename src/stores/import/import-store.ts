import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { importService } from '@/services/import/import.service';
import type {
  ConfirmImportResult,
  ImportHistoryDetail,
  ImportHistoryItem,
  ImportHistoryParams,
  ImportJobSummary,
  ImportMode,
  ImportProgress,
  ImportReportType,
  ImportRowData,
  ImportSummaryCounts,
  PageResult,
  StagingRow,
  StagingRowsParams,
  UpdateStagingRowResult,
  UploadToStagingResult,
  ImportTemplateFormat,
} from '@/types/import/import.types';

interface ImportLoadingStates {
  downloadingTemplate: boolean;
  uploading: boolean;
  loadingRows: boolean;
  updatingRowId: string | null;
  confirming: boolean;
  loadingHistory: boolean;
  loadingHistoryDetail: boolean;
  resumingJobId: string | null;
  downloadingReport: ImportReportType | null;
}

const emptySummary = (): ImportSummaryCounts => ({
  totalRows: 0,
  validCount: 0,
  errorCount: 0,
  successCount: 0,
  failedCount: 0,
});

const emptyPage = <T>(): PageResult<T> => ({
  rows: [],
  page: 1,
  limit: 10,
  totalElements: 0,
  totalPages: 0,
});

const getErrorMessage = (error: unknown, fallback: string): string =>
  error instanceof Error ? error.message : fallback;

export const useImportStore = defineStore('import', () => {
  const currentJobId = ref<string | null>(null);
  const currentJob = ref<ImportJobSummary | null>(null);
  const currentProgress = ref<ImportProgress | null>(null);
  const importMode = ref<ImportMode>('INSERT');
  const summaryCounts = ref<ImportSummaryCounts>(emptySummary());
  const stagingRows = ref<StagingRow[]>([]);
  const stagingPage = ref<PageResult<StagingRow>>(emptyPage<StagingRow>());
  const importHistory = ref<PageResult<ImportHistoryItem>>(
    emptyPage<ImportHistoryItem>()
  );
  const selectedHistoryDetail = ref<ImportHistoryDetail | null>(null);
  const loadingStates = ref<ImportLoadingStates>({
    downloadingTemplate: false,
    uploading: false,
    loadingRows: false,
    updatingRowId: null,
    confirming: false,
    loadingHistory: false,
    loadingHistoryDetail: false,
    resumingJobId: null,
    downloadingReport: null,
  });
  const errorMap = ref<Record<string, Record<string, string>>>({});
  const requestError = ref<string | null>(null);

  const canConfirmImport = computed(() => {
    if (currentJobId.value === null || loadingStates.value.confirming) {
      return false;
    }
    const status = currentJob.value?.status;
    if (status === 'PENDING') {
      return (
        summaryCounts.value.errorCount === 0 &&
        summaryCounts.value.validCount > 0
      );
    }
    if (
      status === 'FAILED' ||
      (status === 'COMPLETED' && summaryCounts.value.failedCount > 0)
    ) {
      return (
        summaryCounts.value.failedCount > 0 ||
        summaryCounts.value.validCount > 0
      );
    }
    return false;
  });

  async function downloadTemplate(
    moduleName: string,
    format: ImportTemplateFormat = 'xlsx'
  ): Promise<Blob> {
    loadingStates.value.downloadingTemplate = true;
    requestError.value = null;
    try {
      return await importService.downloadTemplate(
        moduleName,
        importMode.value,
        format
      );
    } catch (error) {
      requestError.value = getErrorMessage(
        error,
        'Failed to download the import template.'
      );
      throw error;
    } finally {
      loadingStates.value.downloadingTemplate = false;
    }
  }

  async function uploadToStaging(
    moduleName: string,
    file: File
  ): Promise<UploadToStagingResult> {
    loadingStates.value.uploading = true;
    requestError.value = null;
    try {
      const result = await importService.uploadToStaging(
        moduleName,
        importMode.value,
        file
      );
      currentJobId.value = result.jobId;
      currentJob.value = {
        jobId: result.jobId,
        moduleName,
        mode: importMode.value,
        fileName: file.name,
        status: result.status,
        summary: result.summary,
        createdDate: null,
      };
      summaryCounts.value = result.summary;
      stagingRows.value = [];
      stagingPage.value = emptyPage<StagingRow>();
      currentProgress.value = null;
      errorMap.value = {};
      return result;
    } catch (error) {
      requestError.value = getErrorMessage(error, 'Failed to stage the file.');
      throw error;
    } finally {
      loadingStates.value.uploading = false;
    }
  }

  async function getStagingRows(
    jobId: string,
    params: StagingRowsParams
  ): Promise<PageResult<StagingRow>> {
    loadingStates.value.loadingRows = true;
    requestError.value = null;
    try {
      const result = await importService.getStagingRows(jobId, params);
      if (currentJobId.value === jobId) {
        stagingPage.value = result;
        stagingRows.value = result.rows;
        errorMap.value = Object.fromEntries(
          result.rows
            .filter((row) => Object.keys(row.errors).length > 0)
            .map((row) => [row.rowId, row.errors])
        );
      }
      return result;
    } catch (error) {
      requestError.value = getErrorMessage(
        error,
        'Failed to load staging rows.'
      );
      throw error;
    } finally {
      loadingStates.value.loadingRows = false;
    }
  }

  async function updateStagingRow(
    jobId: string,
    rowId: string,
    data: ImportRowData
  ): Promise<UpdateStagingRowResult> {
    loadingStates.value.updatingRowId = rowId;
    requestError.value = null;
    try {
      const result = await importService.updateStagingRow(jobId, rowId, {
        data,
      });
      if (currentJobId.value === jobId) {
        const rowIndex = stagingRows.value.findIndex(
          (row) => row.rowId === rowId
        );
        if (rowIndex !== -1) stagingRows.value[rowIndex] = result.row;
        const pageRowIndex = stagingPage.value.rows.findIndex(
          (row) => row.rowId === rowId
        );
        if (pageRowIndex !== -1)
          stagingPage.value.rows[pageRowIndex] = result.row;

        summaryCounts.value = result.summary;
        if (currentJob.value) {
          if (
            currentJob.value.status === 'FAILED' ||
            currentJob.value.status === 'COMPLETED'
          ) {
            currentJob.value.status = 'PENDING';
          }
          currentJob.value.summary = result.summary;
        }
        if (Object.keys(result.row.errors).length > 0) {
          errorMap.value[rowId] = result.row.errors;
        } else {
          delete errorMap.value[rowId];
        }
      }
      return result;
    } catch (error) {
      requestError.value = getErrorMessage(
        error,
        'Failed to update staging row.'
      );
      throw error;
    } finally {
      loadingStates.value.updatingRowId = null;
    }
  }

  async function confirmImport(jobId: string): Promise<ConfirmImportResult> {
    loadingStates.value.confirming = true;
    requestError.value = null;
    try {
      const result = await importService.confirmImport(jobId);
      if (currentJobId.value === jobId) {
        summaryCounts.value = result.summary;
        if (currentJob.value) {
          currentJob.value.status = result.status;
          currentJob.value.summary = result.summary;
        }
      }
      return result;
    } catch (error) {
      requestError.value = getErrorMessage(error, 'Failed to confirm import.');
      throw error;
    } finally {
      loadingStates.value.confirming = false;
    }
  }

  async function cancelImport(jobId: string): Promise<ConfirmImportResult> {
    requestError.value = null;
    try {
      const result = await importService.cancelImport(jobId);
      if (currentJobId.value === jobId) {
        summaryCounts.value = result.summary;
        if (currentJob.value) {
          currentJob.value.status = result.status;
          currentJob.value.summary = result.summary;
        }
      }
      return result;
    } catch (error) {
      requestError.value = getErrorMessage(error, 'Failed to cancel import.');
      throw error;
    }
  }

  function applyImportProgress(progress: ImportProgress): void {
    if (currentJobId.value !== progress.jobId) return;
    currentProgress.value = progress;
    summaryCounts.value = progress.summary;
    if (currentJob.value) {
      currentJob.value.status = progress.status;
      currentJob.value.summary = progress.summary;
    }
  }

  async function refreshImportProgress(jobId: string): Promise<ImportProgress> {
    requestError.value = null;
    try {
      const progress = await importService.getImportProgress(jobId);
      applyImportProgress(progress);
      return progress;
    } catch (error) {
      requestError.value = getErrorMessage(
        error,
        'Failed to refresh import progress.'
      );
      throw error;
    }
  }

  async function getImportHistory(
    moduleName: string,
    params: ImportHistoryParams
  ): Promise<PageResult<ImportHistoryItem>> {
    loadingStates.value.loadingHistory = true;
    requestError.value = null;
    try {
      const result = await importService.getImportHistory(moduleName, params);
      importHistory.value = result;
      return result;
    } catch (error) {
      requestError.value = getErrorMessage(
        error,
        'Failed to load import history.'
      );
      throw error;
    } finally {
      loadingStates.value.loadingHistory = false;
    }
  }

  async function getImportHistoryDetail(
    jobId: string
  ): Promise<ImportHistoryDetail> {
    loadingStates.value.loadingHistoryDetail = true;
    requestError.value = null;
    try {
      const detail = await importService.getImportHistoryDetail(jobId);
      selectedHistoryDetail.value = detail;
      return detail;
    } catch (error) {
      requestError.value = getErrorMessage(
        error,
        'Failed to load import details.'
      );
      throw error;
    } finally {
      loadingStates.value.loadingHistoryDetail = false;
    }
  }

  async function downloadImportReport(
    reportUrl: string,
    reportType: ImportReportType
  ): Promise<Blob> {
    loadingStates.value.downloadingReport = reportType;
    requestError.value = null;
    try {
      return await importService.downloadReport(reportUrl);
    } catch (error) {
      requestError.value = getErrorMessage(
        error,
        'Failed to download the import report.'
      );
      throw error;
    } finally {
      loadingStates.value.downloadingReport = null;
    }
  }

  async function resumeJob(item: ImportHistoryItem): Promise<ImportProgress> {
    loadingStates.value.resumingJobId = item.jobId;
    requestError.value = null;
    try {
      const progress = await importService.getImportProgress(item.jobId);
      currentJobId.value = item.jobId;
      importMode.value = item.mode;
      currentJob.value = {
        jobId: item.jobId,
        moduleName: item.moduleName,
        mode: item.mode,
        fileName: item.fileName,
        status: progress.status,
        summary: progress.summary,
        createdDate: item.createdDate,
      };
      summaryCounts.value = progress.summary;
      currentProgress.value =
        progress.status === 'PENDING' ? null : progress;
      stagingRows.value = [];
      stagingPage.value = emptyPage<StagingRow>();
      errorMap.value = {};
      return progress;
    } catch (error) {
      requestError.value = getErrorMessage(
        error,
        'Failed to resume staging import.'
      );
      throw error;
    } finally {
      loadingStates.value.resumingJobId = null;
    }
  }

  function clearHistoryDetail(): void {
    selectedHistoryDetail.value = null;
  }

  function clearCurrentJob(): void {
    currentJobId.value = null;
    currentJob.value = null;
    currentProgress.value = null;
    summaryCounts.value = emptySummary();
    stagingRows.value = [];
    stagingPage.value = emptyPage<StagingRow>();
    errorMap.value = {};
    requestError.value = null;
  }

  function clearRequestError(): void {
    requestError.value = null;
  }

  return {
    currentJobId,
    currentJob,
    currentProgress,
    importMode,
    summaryCounts,
    stagingRows,
    stagingPage,
    importHistory,
    selectedHistoryDetail,
    loadingStates,
    errorMap,
    requestError,
    canConfirmImport,
    downloadTemplate,
    uploadToStaging,
    getStagingRows,
    updateStagingRow,
    confirmImport,
    cancelImport,
    applyImportProgress,
    refreshImportProgress,
    getImportHistory,
    getImportHistoryDetail,
    downloadImportReport,
    resumeJob,
    clearHistoryDetail,
    clearCurrentJob,
    clearRequestError,
  };
});
