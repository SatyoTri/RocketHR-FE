import { api } from '@/boot/axios';
import { useAuthStore } from '@/stores/authentication/auth-store';
import type {
  ConfirmImportResult,
  ImportApiEnvelope,
  ImportHistoryDetail,
  ImportHistoryItem,
  ImportHistoryParams,
  ImportJobStatus,
  ImportMode,
  ImportProgress,
  ImportSummaryCounts,
  PageResult,
  StagingRow,
  StagingRowsParams,
  StagingRowStatus,
  UpdateStagingRowPayload,
  UpdateStagingRowResult,
  UploadToStagingResult,
  ImportTemplateFormat,
} from '@/types/import/import.types';

const IMPORT_API = '/api/v1/import';
const PERSONAL_IMPORT_API = '/api/hcadmin/personal-import';

const jobApiBaseMap = new Map<string, string>();
let activeModuleApiBase = IMPORT_API;

const resolveModuleApi = (moduleName?: string): string => {
  const apiBase =
    moduleName?.trim().toUpperCase() === 'PERSONAL_COMPLETE'
      ? PERSONAL_IMPORT_API
      : IMPORT_API;
  activeModuleApiBase = apiBase;
  return apiBase;
};

const resolveJobApi = (jobId: string): string =>
  jobApiBaseMap.get(jobId) ?? activeModuleApiBase;

type RawRecord = Record<string, any>;

const normalizeJobStatus = (status?: string | null): ImportJobStatus => {
  const upper = String(status || 'PENDING').toUpperCase();
  if (upper === 'STAGED' || upper === 'PENDING') return 'PENDING';
  if (upper === 'PROCESSING' || upper === 'IN_PROGRESS') return 'PROCESSING';
  if (upper === 'COMPLETED' || upper === 'SUCCESS') return 'COMPLETED';
  if (upper === 'CANCELLED' || upper === 'CANCELED') return 'CANCELLED';
  return 'FAILED';
};

const normalizeRowStatus = (status?: string | null): StagingRowStatus => {
  const upper = String(status || 'PENDING').toUpperCase();
  if (upper === 'INVALID' || upper === 'ERROR') return 'ERROR';
  if (upper === 'VALID') return 'VALID';
  if (upper === 'SUCCESS' || upper === 'COMPLETED') return 'COMPLETED';
  if (upper === 'FAILED') return 'FAILED';
  if (upper === 'PROCESSING') return 'PROCESSING';
  if (upper === 'CANCELLED') return 'CANCELLED';
  return 'PENDING';
};

const normalizeSummary = (
  raw: RawRecord | null | undefined,
  normalizedStatus?: ImportJobStatus
): ImportSummaryCounts => {
  if (!raw) {
    return {
      totalRows: 0,
      validCount: 0,
      errorCount: 0,
      successCount: 0,
      failedCount: 0,
    };
  }

  if (raw.summary && typeof raw.summary === 'object') {
    return {
      totalRows: Number(raw.summary.totalRows ?? 0),
      validCount: Number(raw.summary.validCount ?? 0),
      errorCount: Number(raw.summary.errorCount ?? 0),
      successCount: Number(raw.summary.successCount ?? 0),
      failedCount: Number(raw.summary.failedCount ?? 0),
    };
  }

  const totalRows = Number(raw.totalRows ?? 0);
  const successRows = Number(raw.successRows ?? 0);
  const failedRows = Number(raw.failedRows ?? 0);
  const status = normalizedStatus ?? normalizeJobStatus(raw.status);
  const isStaged = status === 'PENDING';

  return {
    totalRows,
    validCount: Number(raw.validCount ?? successRows),
    errorCount: Number(raw.errorCount ?? failedRows),
    successCount: isStaged ? 0 : Number(raw.successCount ?? successRows),
    failedCount: isStaged ? 0 : Number(raw.failedCount ?? failedRows),
  };
};

const normalizeRowErrors = (rawErrors: unknown): Record<string, string> => {
  if (!rawErrors) return {};
  if (Array.isArray(rawErrors)) {
    const map: Record<string, string> = {};
    for (const item of rawErrors) {
      if (item && typeof item === 'object') {
        const err = item as RawRecord;
        const field = String(err.field || err.columnName || '_row');
        const msg = String(
          err.errorMessage || err.message || err.errorCode || 'Invalid value'
        );
        map[field] = map[field] ? `${map[field]}; ${msg}` : msg;
      }
    }
    return map;
  }
  if (typeof rawErrors === 'object') {
    return rawErrors as Record<string, string>;
  }
  return {};
};

const normalizeStagingRow = (raw: RawRecord): StagingRow => ({
  rowId: String(raw.rowId ?? raw.id ?? ''),
  rowNumber: Number(raw.rowNumber ?? 0),
  data: (raw.data ?? raw.rawData ?? {}) as Record<string, unknown>,
  status: normalizeRowStatus(raw.status),
  errors: normalizeRowErrors(raw.errors),
});

const normalizeHistoryItem = (
  raw: RawRecord,
  apiBase = IMPORT_API
): ImportHistoryItem => {
  const status = normalizeJobStatus(raw.status);
  const jobId = String(raw.jobId ?? raw.id ?? '');
  if (jobId) {
    jobApiBaseMap.set(jobId, apiBase);
  }
  return {
    jobId,
    moduleName: String(raw.moduleName ?? raw.module ?? ''),
    mode: (String(raw.mode ?? raw.importType ?? 'INSERT').toUpperCase() ===
    'UPDATE'
      ? 'UPDATE'
      : 'INSERT') as ImportMode,
    fileName: String(raw.fileName ?? ''),
    status,
    summary: normalizeSummary(raw, status),
    createdDate: raw.createdDate ? String(raw.createdDate) : null,
    uploadedBy: raw.uploadedBy ?? raw.createdBy ?? null,
    startedAt: raw.startedAt ? String(raw.startedAt) : null,
    completedAt: raw.completedAt ? String(raw.completedAt) : null,
    resultFileUrl:
      raw.resultFileUrl ??
      (jobId && status === 'COMPLETED'
        ? `${apiBase}/${encodeURIComponent(jobId)}/download-success`
        : null),
    errorReportUrl:
      raw.errorReportUrl ??
      (jobId && Number(raw.failedRows ?? raw.summary?.failedCount ?? 0) > 0
        ? `${apiBase}/${encodeURIComponent(jobId)}/download-failed`
        : null),
  };
};

const normalizeProgress = (raw: RawRecord): ImportProgress => {
  const status = normalizeJobStatus(raw.status);
  return {
    jobId: String(raw.jobId ?? raw.id ?? ''),
    status,
    summary: normalizeSummary(raw, status),
    percentage: Number(raw.percentage ?? raw.progressPercent ?? 0),
  };
};

export const importService = {
  async downloadTemplate(
    moduleName: string,
    mode: ImportMode,
    format: ImportTemplateFormat = 'xlsx'
  ): Promise<Blob> {
    const apiBase = resolveModuleApi(moduleName);
    return api.get<Blob>(`${apiBase}/template`, {
      params: { module: moduleName, importType: mode, format },
      responseType: 'blob',
    });
  },

  async uploadToStaging(
    moduleName: string,
    mode: ImportMode,
    file: File
  ): Promise<UploadToStagingResult> {
    const apiBase = resolveModuleApi(moduleName);
    const formData = new FormData();
    formData.append('module', moduleName);
    formData.append('importType', mode);
    formData.append('file', file);

    const response = await api.post<ImportApiEnvelope<RawRecord>>(
      apiBase,
      formData
    );

    const raw = response.data ?? {};
    const status = normalizeJobStatus(raw.status);
    const jobId = String(raw.jobId ?? raw.id ?? '');
    if (jobId) {
      jobApiBaseMap.set(jobId, apiBase);
    }
    return {
      jobId,
      status,
      summary: normalizeSummary(raw, status),
    };
  },

  async getStagingRows(
    jobId: string,
    params: StagingRowsParams
  ): Promise<PageResult<StagingRow>> {
    const apiBase = resolveJobApi(jobId);
    const backendStatusFilter =
      params.statusFilter === 'ERROR' ? 'INVALID' : params.statusFilter;

    const response = await api.get<ImportApiEnvelope<RawRecord>>(
      `${apiBase}/${encodeURIComponent(jobId)}/rows`,
      {
        params: {
          page: params.page,
          limit: params.limit,
          ...(backendStatusFilter ? { statusFilter: backendStatusFilter } : {}),
          ...(params.search ? { search: params.search } : {}),
        },
      }
    );

    const raw = response.data ?? {};
    const list: RawRecord[] = Array.isArray(raw.rows)
      ? raw.rows
      : Array.isArray(raw.content)
      ? raw.content
      : [];

    return {
      rows: list.map(normalizeStagingRow),
      page: Number(raw.page ?? params.page ?? 1),
      limit: Number(raw.limit ?? params.limit ?? 10),
      totalElements: Number(raw.totalElements ?? list.length),
      totalPages: Number(raw.totalPages ?? 1),
    };
  },

  async updateStagingRow(
    jobId: string,
    rowId: string,
    payload: UpdateStagingRowPayload
  ): Promise<UpdateStagingRowResult> {
    const apiBase = resolveJobApi(jobId);
    const response = await api.patch<ImportApiEnvelope<RawRecord>>(
      `${apiBase}/${encodeURIComponent(jobId)}/rows/${encodeURIComponent(
        rowId
      )}`,
      { rawData: payload.data }
    );

    const raw = response.data ?? {};
    const row = normalizeStagingRow(raw.row ?? raw);

    let summary: ImportSummaryCounts;
    if (raw.summary) {
      summary = normalizeSummary(raw);
    } else {
      const progress = await this.getImportProgress(jobId);
      summary = progress.summary;
    }

    return { row, summary };
  },

  async confirmImport(jobId: string): Promise<ConfirmImportResult> {
    const apiBase = resolveJobApi(jobId);
    const response = await api.post<ImportApiEnvelope<RawRecord>>(
      `${apiBase}/${encodeURIComponent(jobId)}/confirm`
    );

    const raw = response.data ?? {};
    const status = normalizeJobStatus(raw.status);
    return {
      jobId: String(raw.jobId ?? jobId),
      status,
      summary: normalizeSummary(raw, status),
      message: response.message,
    };
  },

  async cancelImport(jobId: string): Promise<ConfirmImportResult> {
    const apiBase = resolveJobApi(jobId);
    const response = await api.post<ImportApiEnvelope<RawRecord>>(
      `${apiBase}/${encodeURIComponent(jobId)}/cancel`
    );

    const raw = response.data ?? {};
    const status = normalizeJobStatus(raw.status);
    return {
      jobId: String(raw.jobId ?? jobId),
      status,
      summary: normalizeSummary(raw, status),
      message: response.message,
    };
  },

  async getImportProgress(jobId: string): Promise<ImportProgress> {
    const apiBase = resolveJobApi(jobId);
    const response = await api.get<ImportApiEnvelope<RawRecord>>(
      `${apiBase}/${encodeURIComponent(jobId)}/progress`
    );

    return normalizeProgress(response.data ?? { jobId });
  },

  streamImportProgress(
    jobId: string,
    handlers: {
      onProgress: (progress: ImportProgress) => void;
      onError?: (error: Error) => void;
      onComplete?: () => void;
    }
  ): { close: () => void } {
    const abortController = new AbortController();
    let closed = false;

    const close = () => {
      if (closed) return;
      closed = true;
      abortController.abort();
    };

    const parseSseChunk = (rawEvent: string) => {
      let eventName = 'message';
      const dataLines: string[] = [];

      for (const line of rawEvent.split(/\r?\n/)) {
        if (line.startsWith('event:')) {
          eventName = line.substring(6).trim();
        } else if (line.startsWith('data:')) {
          dataLines.push(line.substring(5).trim());
        }
      }

      const payload = dataLines.join('\n');
      if (!payload) return;

      if (eventName === 'progress' || eventName === 'message') {
        try {
          const parsed = JSON.parse(payload) as RawRecord;
          handlers.onProgress(normalizeProgress(parsed));
        } catch {
          // Ignore malformed or heartbeat frames
        }
      }
    };

    const connect = async (retriedAuth = false): Promise<void> => {
      const authStore = useAuthStore();
      const token = authStore.getTokenFromCookie() || authStore.token;
      const baseUrl = (
        api.defaults.baseURL ||
        import.meta.env.VITE_API_URL ||
        ''
      ).replace(/\/+$/, '');
      const apiBase = resolveJobApi(jobId);
      const streamUrl = `${baseUrl}${apiBase}/${encodeURIComponent(
        jobId
      )}/progress/stream`;

      try {
        const headers: Record<string, string> = {
          Accept: 'text/event-stream',
        };
        if (token) {
          headers.Authorization = `Bearer ${token}`;
        }

        const response = await fetch(streamUrl, {
          method: 'GET',
          headers,
          signal: abortController.signal,
        });

        if (response.status === 401 && !retriedAuth) {
          await authStore.refreshAccessToken();
          return connect(true);
        }

        if (!response.ok || !response.body) {
          throw new Error(`SSE progress stream gagal (${response.status}).`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (!closed) {
          const { value, done } = await reader.read();
          if (done) {
            if (buffer.trim()) {
              parseSseChunk(buffer);
            }
            break;
          }

          buffer += decoder.decode(value, { stream: true });
          const frames = buffer.split(/\r?\n\r?\n/);
          buffer = frames.pop() ?? '';

          for (const frame of frames) {
            if (frame.trim()) {
              parseSseChunk(frame);
            }
          }
        }

        if (!closed) {
          handlers.onComplete?.();
        }
      } catch (error) {
        if (closed || (error as Error).name === 'AbortError') {
          return;
        }
        handlers.onError?.(
          error instanceof Error
            ? error
            : new Error('Koneksi realtime progress terputus.')
        );
      }
    };

    void connect();

    return { close };
  },

  async getImportHistory(
    moduleName: string,
    params: ImportHistoryParams
  ): Promise<PageResult<ImportHistoryItem>> {
    const apiBase = resolveModuleApi(moduleName);
    const response = await api.get<ImportApiEnvelope<RawRecord>>(apiBase, {
      params: { module: moduleName, ...params },
    });

    const raw = response.data ?? {};
    const list: RawRecord[] = Array.isArray(raw.rows)
      ? raw.rows
      : Array.isArray(raw.content)
      ? raw.content
      : [];

    return {
      rows: list.map((item) => normalizeHistoryItem(item, apiBase)),
      page: Number(raw.page ?? params.page ?? 1),
      limit: Number(raw.limit ?? params.limit ?? 10),
      totalElements: Number(raw.totalElements ?? list.length),
      totalPages: Number(raw.totalPages ?? 1),
    };
  },

  async getImportHistoryDetail(jobId: string): Promise<ImportHistoryDetail> {
    const apiBase = resolveJobApi(jobId);
    const response = await api.get<ImportApiEnvelope<RawRecord>>(
      `${apiBase}/${encodeURIComponent(jobId)}`
    );

    const raw = response.data ?? {};
    if (raw.item) {
      return {
        item: normalizeHistoryItem(raw.item, apiBase),
        logs: Array.isArray(raw.logs) ? raw.logs : [],
      };
    }

    return {
      item: normalizeHistoryItem(raw, apiBase),
      logs: [],
    };
  },

  async downloadReport(reportUrl: string): Promise<Blob> {
    const apiBaseUrl = import.meta.env.VITE_API_URL;
    if (!apiBaseUrl) {
      throw new Error('The API base URL is not configured.');
    }

    const apiBase = new URL(apiBaseUrl, window.location.origin);
    const targetUrl = new URL(reportUrl, apiBase);
    if (targetUrl.origin !== apiBase.origin) {
      throw new Error('Import reports must be hosted by the configured API.');
    }

    return api.get<Blob>(`${targetUrl.pathname}${targetUrl.search}`, {
      responseType: 'blob',
    });
  },
};
