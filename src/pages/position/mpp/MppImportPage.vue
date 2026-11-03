<template>
  <section>
    <div class="level mb-5">
      <div class="level-left">
        <div>
          <h1 class="title is-4 mb-1">MPP Import</h1>
          <p class="has-text-grey">
            Upload an MPP spreadsheet and monitor each row.
          </p>
        </div>
      </div>

      <div class="level-right">
        <div class="buttons">
          <div class="select is-small">
            <select v-model="importType" aria-label="Import mode">
              <option value="INSERT">Insert new</option>
              <option value="UPDATE">Update existing</option>
              <option value="UPSERT">Insert or update</option>
            </select>
          </div>
          <Button
            color="secondary"
            size="small"
            icon-left="fas fa-download"
            :loading="downloadingTemplate"
            @click="downloadTemplate"
          >
            Download Template
          </Button>
          <Button
            color="primary"
            size="small"
            icon-left="fas fa-upload"
            :loading="uploading"
            @click="fileInputRef?.click()"
          >
            Import File
          </Button>
        </div>
      </div>
    </div>

    <input
      ref="fileInputRef"
      class="is-hidden"
      type="file"
      accept=".xlsx,.xls"
      @change="handleFileChange"
    />

    <div class="box mb-5">
      <div class="level mb-4">
        <div class="level-left">
          <div>
            <p class="heading mb-2">Import Summary</p>
            <p v-if="activeImport" class="has-text-weight-semibold">
              {{ activeImport.fileName }}
            </p>
            <p v-else class="has-text-grey">No MPP import found.</p>
          </div>
        </div>
        <div class="level-right is-flex is-align-items-center">
          <div v-if="imports.length" class="select is-small mr-3">
            <select v-model="activeImportId" aria-label="Select import history">
              <option
                v-for="item in imports"
                :key="item.importId"
                :value="item.importId"
              >
                {{ item.fileName }} · {{ formatDate(item.createdDate) }}
              </option>
            </select>
          </div>
          <span
            v-if="activeImport"
            class="tag is-medium"
            :class="statusClass(activeImport.status, activeImport.failedRows)"
          >
            {{ statusLabel(activeImport.status, activeImport.failedRows) }}
          </span>
        </div>
      </div>

      <div class="columns is-mobile is-multiline mb-0">
        <div class="column is-6-mobile is-3-tablet">
          <div class="summary-item">
            <p class="heading">Total Rows</p>
            <p class="summary-value">{{ activeImport?.totalRows ?? 0 }}</p>
          </div>
        </div>
        <div class="column is-6-mobile is-3-tablet">
          <div class="summary-item">
            <p class="heading">Success</p>
            <p class="summary-value has-text-success">
              {{ activeImport?.successRows ?? 0 }}
            </p>
          </div>
        </div>
        <div class="column is-6-mobile is-3-tablet">
          <div class="summary-item">
            <p class="heading">Failed</p>
            <p class="summary-value has-text-danger">
              {{ activeImport?.failedRows ?? 0 }}
            </p>
          </div>
        </div>
        <div class="column is-6-mobile is-3-tablet">
          <div class="summary-item">
            <p class="heading">Progress</p>
            <p class="summary-value">{{ progressPercentage }}%</p>
            <progress
              class="progress is-small is-primary mt-2"
              :value="progressPercentage"
              max="100"
            >
              {{ progressPercentage }}%
            </progress>
          </div>
        </div>
      </div>
    </div>

    <div class="level mb-3">
      <div class="level-left">
        <h2 class="title is-5 mb-0">Imported Rows</h2>
      </div>
      <div class="level-right">
        <Button
          color="secondary"
          size="small"
          icon-left="fas fa-rotate"
          :loading="loadingHistory || loadingRows"
          :disabled="!activeImportId"
          @click="refreshCurrentImport"
        >
          Refresh
        </Button>
      </div>
    </div>

    <BaseTable
      ref="tableRef"
      v-model:pagination="pagination"
      :columns="columns"
      :data="rows"
      :loading="loadingRows"
      :has-actions="true"
      :selectable="false"
      @request="onRequest"
    >
      <template #cell-status="{ row }">
        <span class="tag" :class="statusClass(row.status)">
          {{ statusLabel(row.status) }}
        </span>
      </template>
      <template #cell-errors="{ row }">
        <span v-if="row.errors.length" class="has-text-danger">
          {{ row.errors.map((error) => error.errorMessage).join('; ') }}
        </span>
        <span v-else class="has-text-grey">-</span>
      </template>
      <template #actions="{ row }">
        <Button
          v-if="row.status === 'FAILED'"
          color="warning"
          light
          size="small"
          icon-left="fas fa-rotate-right"
          :loading="retryingRowId === row.id"
          :disabled="!!retryingRowId"
          @click="retryRow(row)"
        >
          Retry
        </Button>
        <span v-else class="has-text-grey">-</span>
      </template>
    </BaseTable>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type {
  PageDto,
  PaginationDto,
  TableColumn,
  TableRequestDto,
} from '@/types/pagination/pagination';
import { api } from '@/boot/axios';
import { paginationRequest } from '@/types/pagination/apiHelper';
import { useNotify } from '@/composables/notify';
import BaseTable from '@/components/~global/BaseTable.vue';
import Button from '@/components/~global/Button.vue';

const MPP_IMPORT_MODULE = 'MPP_MASTER';
const IMPORT_API = '/api/v1/import';

interface ImportEnvelope<T> {
  statusCode: number;
  status: string;
  message: string;
  data: T;
}

interface ImportHistory {
  importId: string;
  module: string;
  importType: string;
  fileName: string;
  status: string;
  totalRows: number;
  successRows: number;
  failedRows: number;
  createdDate: string | null;
  startedAt: string | null;
  completedAt: string | null;
}

interface ImportRowError {
  columnName: string | null;
  errorCode: string | null;
  errorMessage: string;
}

interface ImportRow {
  id: string;
  rowNumber: number;
  referenceId: string | null;
  rawData: Record<string, string>;
  status: string;
  processedAt: string | null;
  errors: ImportRowError[];
}

interface ImportResponse {
  importId: string;
  module: string;
  status: string;
  message: string;
}

interface ImportProgress {
  importId: string;
  module: string;
  status: string;
  totalRows: number;
  successRows: number;
  failedRows: number;
  percentage: number;
}

interface BaseTableExpose {
  requestServerInteraction(): void;
}

const { notify } = useNotify();
const fileInputRef = ref<HTMLInputElement | null>(null);
const tableRef = ref<BaseTableExpose | null>(null);
const imports = ref<ImportHistory[]>([]);
const activeImportId = ref('');
const importType = ref<'INSERT' | 'UPDATE' | 'UPSERT'>('INSERT');
const rows = ref<PageDto<ImportRow>>(emptyPage());
const loadingHistory = ref(false);
const loadingRows = ref(false);
const uploading = ref(false);
const downloadingTemplate = ref(false);
const retryingRowId = ref('');
const pagination = ref<PaginationDto>({
  sortBy: 'rowNumber',
  descending: false,
  page: 1,
  rowsPerPage: 10,
});

let pollTimer: ReturnType<typeof setInterval> | undefined;
let isPolling = false;
let rowsRequestSequence = 0;

const activeImport = computed(
  () =>
    imports.value.find((item) => item.importId === activeImportId.value) ?? null
);
const progressPercentage = computed(() => {
  const total = activeImport.value?.totalRows ?? 0;
  if (!total) return activeImport.value?.status === 'COMPLETED' ? 100 : 0;
  const processed =
    (activeImport.value?.successRows ?? 0) +
    (activeImport.value?.failedRows ?? 0);
  return Math.min(100, Math.round((processed / total) * 100));
});

const columns: TableColumn<ImportRow>[] = [
  { key: 'rowNumber', label: 'Row', width: '80px', sortable: true },
  {
    key: 'mppName',
    label: 'MPP Name',
    field: (row) => rawValue(row, 'MPP Group Name') || '-',
    sortable: false,
  },
  {
    key: 'positionGroup',
    label: 'Position Group',
    field: (row) => rawValue(row, 'Position Group') || '-',
    sortable: false,
  },
  {
    key: 'picPosition',
    label: 'PIC Position',
    field: (row) => rawValue(row, 'PIC Position') || '-',
    sortable: false,
  },
  {
    key: 'companyOffice',
    label: 'Company Office',
    field: (row) => rawValue(row, 'Company Office') || '-',
    sortable: false,
  },
  {
    key: 'type',
    label: 'Type',
    field: (row) =>
      rawValue(row, 'Type (HO/BO)') || rawValue(row, 'Type') || '-',
    sortable: false,
  },
  {
    key: 'startDate',
    label: 'Start Date',
    field: (row) => formatDate(rawValue(row, 'Start Date')),
    sortable: false,
  },
  {
    key: 'endDate',
    label: 'End Date',
    field: (row) => formatDate(rawValue(row, 'End Date')),
    sortable: false,
  },
  {
    key: 'importType',
    label: 'Import Type',
    field: () => activeImport.value?.importType ?? '-',
    sortable: false,
  },
  { key: 'status', label: 'Status', width: '140px', sortable: false },
  { key: 'errors', label: 'Error', sortable: false },
];

function emptyPage(): PageDto<ImportRow> {
  return {
    content: [],
    pageNumber: 1,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    last: true,
  };
}

function rawValue(row: ImportRow, label: string): string {
  const key = Object.keys(row.rawData).find(
    (rawKey) => rawKey.trim().toLowerCase() === label.toLowerCase()
  );
  return key ? row.rawData[key] : '';
}

function statusLabel(status: string, failedRows = 0): string {
  if (status === 'COMPLETED' && failedRows > 0) return 'Completed with errors';
  return status
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function statusClass(status: string, failedRows = 0): string {
  if (status === 'FAILED' || (status === 'COMPLETED' && failedRows > 0)) {
    return 'is-danger is-light';
  }
  if (status === 'SUCCESS' || status === 'COMPLETED')
    return 'is-success is-light';
  if (status === 'PROCESSING' || status === 'PENDING')
    return 'is-info is-light';
  return 'is-light';
}

function formatDate(value: string | null): string {
  if (!value) return '-';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '-'
    : date.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
}

async function loadHistory(selectLatest = false): Promise<void> {
  loadingHistory.value = true;
  try {
    const response = await api.get<ImportEnvelope<ImportHistory[]>>(
      IMPORT_API,
      {
        params: { module: MPP_IMPORT_MODULE },
      }
    );
    imports.value = response.data;
    if (
      selectLatest ||
      !imports.value.some((item) => item.importId === activeImportId.value)
    ) {
      activeImportId.value = imports.value[0]?.importId ?? '';
    }
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to load MPP import history.',
    });
    console.error('Failed to load MPP import history', error);
  } finally {
    loadingHistory.value = false;
  }
}

async function onRequest(request: TableRequestDto): Promise<void> {
  const requestId = activeImportId.value;
  const requestSequence = ++rowsRequestSequence;
  if (!requestId) {
    rows.value = emptyPage();
    loadingRows.value = false;
    return;
  }

  loadingRows.value = true;
  try {
    const response = await paginationRequest<ImportRow>(
      `${IMPORT_API}/${requestId}/rows`,
      request
    );
    if (
      activeImportId.value === requestId &&
      requestSequence === rowsRequestSequence
    ) {
      rows.value = response.data;
    }
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to load imported MPP rows.',
    });
    console.error('Failed to load imported MPP rows', error);
  } finally {
    if (requestSequence === rowsRequestSequence) loadingRows.value = false;
  }
}

async function handleFileChange(event: Event): Promise<void> {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;

  const formData = new FormData();
  formData.append('module', MPP_IMPORT_MODULE);
  formData.append('importType', importType.value);
  formData.append('file', file);

  uploading.value = true;
  try {
    const response = await api.post<ImportResponse>(IMPORT_API, formData);
    await loadHistory(true);
    activeImportId.value = response.importId;
    notify({ type: 'success', message: 'MPP import has been queued.' });
    await refreshCurrentImport();
    startPolling();
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to upload MPP import file.',
    });
    console.error('Failed to upload MPP import file', error);
  } finally {
    uploading.value = false;
  }
}

async function downloadTemplate(): Promise<void> {
  downloadingTemplate.value = true;
  try {
    const file = await api.get<Blob>(`${IMPORT_API}/template`, {
      params: { module: MPP_IMPORT_MODULE },
      responseType: 'blob',
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Template_Import_${MPP_IMPORT_MODULE}.xlsx`;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to download MPP import template.',
    });
    console.error('Failed to download MPP import template', error);
  } finally {
    downloadingTemplate.value = false;
  }
}

async function retryRow(row: ImportRow): Promise<void> {
  if (!activeImportId.value) return;
  retryingRowId.value = row.id;
  try {
    await api.post<ImportEnvelope<ImportRow>>(
      `${IMPORT_API}/${activeImportId.value}/rows/${row.id}/retry`
    );
    notify({
      type: 'success',
      message: `Row ${row.rowNumber} has been queued for retry.`,
    });
    await loadHistory();
    await refreshCurrentImport();
    startPolling();
  } catch (error) {
    notify({ type: 'error', message: `Failed to retry row ${row.rowNumber}.` });
    console.error(`Failed to retry MPP import row ${row.id}`, error);
  } finally {
    retryingRowId.value = '';
  }
}

async function refreshCurrentImport(): Promise<void> {
  if (!activeImportId.value) return;
  await Promise.all([loadHistory(), refreshRows()]);
}

async function refreshRows(): Promise<void> {
  pagination.value.page = 1;
  tableRef.value?.requestServerInteraction();
}

async function refreshProgress(): Promise<void> {
  if (!activeImportId.value || isPolling) return;
  isPolling = true;
  const importId = activeImportId.value;
  try {
    const progress = await api.get<ImportProgress>(
      `${IMPORT_API}/${importId}/progress`
    );
    const currentImport = imports.value.find(
      (item) => item.importId === importId
    );
    if (currentImport) {
      Object.assign(currentImport, {
        status: progress.status,
        totalRows: progress.totalRows,
        successRows: progress.successRows,
        failedRows: progress.failedRows,
      });
    }
    await refreshRows();
    if (progress.status !== 'PROCESSING' && progress.status !== 'PENDING') {
      stopPolling();
      await loadHistory();
    }
  } catch (error) {
    notify({
      type: 'error',
      message: 'Failed to refresh MPP import progress.',
    });
    console.error('Failed to refresh MPP import progress', error);
    stopPolling();
  } finally {
    isPolling = false;
  }
}

function startPolling(): void {
  stopPolling();
  if (!activeImportId.value) return;
  pollTimer = setInterval(() => {
    void refreshProgress();
  }, 3000);
}

function stopPolling(): void {
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = undefined;
}

watch(activeImportId, async (importId) => {
  pagination.value.page = 1;
  rows.value = emptyPage();
  tableRef.value?.requestServerInteraction();
  stopPolling();
  const selected = imports.value.find((item) => item.importId === importId);
  if (selected?.status === 'PROCESSING' || selected?.status === 'PENDING') {
    startPolling();
  }
});

onMounted(() => {
  void loadHistory(true);
});

onBeforeUnmount(stopPolling);
</script>

<style scoped>
.summary-item {
  min-height: 90px;
}

.summary-value {
  font-size: 1.5rem;
  font-weight: 600;
}

.progress {
  max-width: 180px;
}
</style>
