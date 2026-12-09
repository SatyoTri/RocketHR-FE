import { api } from '@/boot/axios';
import { useAuthStore } from '@/stores/authentication/auth-store';
import type {
  ConfirmImportResult,
  ImportApiEnvelope,
  ImportHistoryDetail,
  ImportHistoryItem,
  ImportHistoryParams,
  ImportMode,
  ImportProgress,
  PageResult,
  StagingRow,
  StagingRowsParams,
  UpdateStagingRowPayload,
  UpdateStagingRowResult,
  UploadToStagingResult,
  ImportTemplateFormat,
} from '@/types/import/import.types';

const IMPORT_API = '/api/v1/import';

export const importService = {
  async downloadTemplate(
    moduleName: string,
    mode: ImportMode,
    format: ImportTemplateFormat = 'xlsx'
  ): Promise<Blob> {
    return api.get<Blob>(`${IMPORT_API}/template`, {
      params: { module: moduleName, importType: mode, format },
      responseType: 'blob',
    });
  },

  async uploadToStaging(
    moduleName: string,
    mode: ImportMode,
    file: File
  ): Promise<UploadToStagingResult> {
    const formData = new FormData();
    formData.append('module', moduleName);
    formData.append('importType', mode);
    formData.append('file', file);

    const response = await api.post<ImportApiEnvelope<UploadToStagingResult>>(
      IMPORT_API,
      formData
    );

    return response.data;
  },

  async getStagingRows(
    jobId: string,
    params: StagingRowsParams
  ): Promise<PageResult<StagingRow>> {
    const response = await api.get<ImportApiEnvelope<PageResult<StagingRow>>>(
      `${IMPORT_API}/${encodeURIComponent(jobId)}/rows`,
      { params }
    );

    return response.data;
  },

  async updateStagingRow(
    jobId: string,
    rowId: string,
    payload: UpdateStagingRowPayload
  ): Promise<UpdateStagingRowResult> {
    const response = await api.patch<ImportApiEnvelope<UpdateStagingRowResult>>(
      `${IMPORT_API}/${encodeURIComponent(jobId)}/rows/${encodeURIComponent(
        rowId
      )}`,
      payload
    );

    return response.data;
  },

  async confirmImport(jobId: string): Promise<ConfirmImportResult> {
    const response = await api.post<ImportApiEnvelope<ConfirmImportResult>>(
      `${IMPORT_API}/${encodeURIComponent(jobId)}/confirm`
    );

    return response.data;
  },

  async cancelImport(jobId: string): Promise<ConfirmImportResult> {
    const response = await api.post<ImportApiEnvelope<ConfirmImportResult>>(
      `${IMPORT_API}/${encodeURIComponent(jobId)}/cancel`
    );

    return response.data;
  },

  async getImportProgress(jobId: string): Promise<ImportProgress> {
    const response = await api.get<ImportApiEnvelope<ImportProgress>>(
      `${IMPORT_API}/${encodeURIComponent(jobId)}/progress`
    );

    return response.data;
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
          const parsed = JSON.parse(payload) as ImportProgress;
          handlers.onProgress(parsed);
        } catch {
          // Ignore malformed or heartbeat frames
        }
      }
    };

    const connect = async (retriedAuth = false): Promise<void> => {
      const authStore = useAuthStore();
      const token = authStore.getTokenFromCookie() || authStore.token;
      const baseUrl = (api.defaults.baseURL || import.meta.env.VITE_API_URL || '').replace(
        /\/+$/,
        ''
      );
      const streamUrl = `${baseUrl}${IMPORT_API}/${encodeURIComponent(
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
    const response = await api.get<
      ImportApiEnvelope<PageResult<ImportHistoryItem>>
    >(IMPORT_API, {
      params: { module: moduleName, ...params },
    });

    return response.data;
  },

  async getImportHistoryDetail(jobId: string): Promise<ImportHistoryDetail> {
    const response = await api.get<ImportApiEnvelope<ImportHistoryDetail>>(
      `${IMPORT_API}/${encodeURIComponent(jobId)}`
    );

    return response.data;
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
